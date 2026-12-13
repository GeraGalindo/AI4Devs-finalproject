import pg from 'pg';
import request from 'supertest';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { lockFailureCode } from '../../src/modules/profile/profile.repository.js';
import { expectError } from '../support/auth-app.js';
import { CSRF, profileRow, profileTestContext, waitForLockWaiters } from '../support/profile-app.js';

/**
 * DEV-005: bloqueo de la fila de `users` (`SELECT … FOR UPDATE`), `lock_timeout` de 5 s y `503`
 * (D1-A), contra PostgreSQL real y con conexiones independientes. La sincronización es
 * determinista: se espera a que PostgreSQL muestre a las sesiones esperando el bloqueo.
 */
const ctx = profileTestContext();

beforeEach(() => ctx.reset());
afterAll(() => ctx.close());

/** Conexión independiente que bloquea la fila del usuario hasta que se libere. */
async function holdRowLock(userId: string) {
  const client = new pg.Client({ connectionString: process.env.TEST_DATABASE_URL });
  await client.connect();
  await client.query('BEGIN');
  await client.query('SELECT id FROM users WHERE id = $1 FOR UPDATE', [userId]);
  return {
    release: async () => {
      await client.query('COMMIT');
      await client.end();
    },
  };
}

/**
 * Envía la petición **ya**: una petición de supertest es perezosa y no sale hasta que alguien
 * llama a `then`. Así puede quedar esperando el bloqueo mientras la prueba observa PostgreSQL.
 */
const patch = (cookie: string, body: object): Promise<request.Response> =>
  request(ctx.app())
    .patch('/api/profile')
    .set(CSRF)
    .set('Cookie', cookie)
    .send(body)
    .then((res) => res);

describe('row lock contention (CA5, CA6)', () => {
  it(
    'answers 503 TEMPORARILY_UNAVAILABLE after the production 5 s lock_timeout, without changes',
    async () => {
      const ana = await ctx.signUp('ana@example.com');
      const before = await profileRow(ctx.pool, ana.id);
      const lock = await holdRowLock(ana.id);
      try {
        const started = Date.now();
        const pending = patch(ana.cookie, { timezone: 'UTC', availableWeekdays: [1, 3] });
        // CA5: lo que espera es el `SELECT … FOR UPDATE` previo, no el `UPDATE`.
        const [waiting] = await waitForLockWaiters(ctx.pool, 1);
        expect(waiting).toMatch(/^\s*SELECT\b[\s\S]*\bFOR UPDATE\b/i);
        const res = await pending;
        const elapsed = Date.now() - started;

        expectError(res, 503, 'TEMPORARILY_UNAVAILABLE');
        expect(res.headers['cache-control']).toBe('no-store');
        expect(JSON.stringify(res.body)).not.toMatch(/55P03|lock|users|SELECT/i);
        // El límite es el `lock_timeout` real de 5 s, no un tiempo de la prueba.
        expect(elapsed).toBeGreaterThanOrEqual(4500);
        expect(elapsed).toBeLessThan(10_000);
      } finally {
        await lock.release();
      }
      expect(await profileRow(ctx.pool, ana.id)).toEqual(before);
    },
    20_000,
  );

  it('waits for a short lock and then applies the update', async () => {
    const ana = await ctx.signUp('ana@example.com');
    const lock = await holdRowLock(ana.id);
    let released = false;
    try {
      const pending = patch(ana.cookie, { timezone: 'UTC' });
      await waitForLockWaiters(ctx.pool, 1);
      await lock.release();
      released = true;
      const res = await pending;
      expect(res.status).toBe(200);
    } finally {
      if (!released) await lock.release();
    }
    expect((await profileRow(ctx.pool, ana.id)).timezone).toBe('UTC');
  });
});

describe('concurrent updates of different fields (approved check 9)', () => {
  it('serialises both PATCH requests on the row lock and loses neither update', async () => {
    const ana = await ctx.signUp('ana@example.com');
    const lock = await holdRowLock(ana.id);

    let released = false;
    let daysRes: request.Response;
    let zoneRes: request.Response;
    try {
      // Las dos peticiones llegan mientras la fila está bloqueada y quedan esperando a la vez.
      const days = patch(ana.cookie, { availableWeekdays: [4, 2] });
      const zone = patch(ana.cookie, { timezone: 'America/Bogota' });
      const waiting = await waitForLockWaiters(ctx.pool, 2);
      expect(waiting.every((query) => /\bFOR UPDATE\b/i.test(query))).toBe(true);
      await lock.release();
      released = true;
      [daysRes, zoneRes] = await Promise.all([days, zone]);
    } finally {
      if (!released) await lock.release();
    }

    expect(daysRes.status).toBe(200);
    expect(zoneRes.status).toBe(200);
    const row = await profileRow(ctx.pool, ana.id);
    expect([row.timezone, row.available_weekdays]).toEqual(['America/Bogota', [2, 4]]);
    // La que se aplicó en segundo lugar ya ve el cambio de la primera.
    const responses = [daysRes.body, zoneRes.body];
    expect(responses).toContainEqual({ timezone: 'America/Bogota', availableWeekdays: [2, 4] });
  });
});

describe('PostgreSQL lock errors through Prisma (D1-A evidence)', () => {
  it('recognises the real 55P03 and 40P01 errors as Prisma reports them', async () => {
    const ana = await ctx.signUp('ana@example.com');
    const bob = await ctx.signUp('bob@example.com');

    // 55P03: lock_timeout agotado dentro de una transacción interactiva de Prisma.
    const lock = await holdRowLock(ana.id);
    const timeoutError = await ctx.prisma
      .$transaction(async (tx) => {
        await tx.$executeRawUnsafe(`SET LOCAL lock_timeout = '200ms'`);
        await tx.$queryRaw`SELECT id FROM users WHERE id = ${ana.id}::uuid FOR UPDATE`;
      })
      .then(
        () => undefined,
        (err: unknown) => err,
      )
      .finally(() => lock.release());
    expect(lockFailureCode(timeoutError)).toBe('55P03');

    // 40P01: dos transacciones que bloquean las mismas filas en orden inverso (barreras explícitas).
    let firstLocked!: () => void;
    let secondLocked!: () => void;
    const aLocked = new Promise<void>((resolve) => (firstLocked = resolve));
    const bLocked = new Promise<void>((resolve) => (secondLocked = resolve));
    const crossLock = (first: string, second: string, signal: () => void, wait: Promise<void>) =>
      ctx.prisma
        .$transaction(
          async (tx) => {
            await tx.$queryRaw`SELECT id FROM users WHERE id = ${first}::uuid FOR UPDATE`;
            signal();
            await wait;
            await tx.$queryRaw`SELECT id FROM users WHERE id = ${second}::uuid FOR UPDATE`;
          },
          { timeout: 15_000 },
        )
        .then(
          () => undefined,
          (err: unknown) => err,
        );
    const results = await Promise.all([
      crossLock(ana.id, bob.id, firstLocked, bLocked),
      crossLock(bob.id, ana.id, secondLocked, aLocked),
    ]);
    const failures = results.filter((r) => r !== undefined);
    expect(failures).toHaveLength(1);
    expect(lockFailureCode(failures[0])).toBe('40P01');
  });
});
