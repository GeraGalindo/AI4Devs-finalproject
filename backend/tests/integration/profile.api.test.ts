import request from 'supertest';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { expectError } from '../support/auth-app.js';
import { CSRF, profileRow, profileTestContext } from '../support/profile-app.js';

/**
 * DEV-005: `GET` y `PATCH /api/profile` contra PostgreSQL real (HU-06, HU-07; sección 4, "Perfil").
 * Cada comprobación negativa verifica también, con SQL, que la fila no cambió.
 */
const ctx = profileTestContext();

beforeEach(() => ctx.reset());
afterAll(() => ctx.close());

const patch = (cookie: string | undefined, body: unknown) => {
  const req = request(ctx.app()).patch('/api/profile').set(CSRF);
  if (cookie) req.set('Cookie', cookie);
  return req.send(body as object);
};
const get = (cookie?: string) => {
  const req = request(ctx.app()).get('/api/profile');
  if (cookie) req.set('Cookie', cookie);
  return req;
};

describe('authentication (CA4)', () => {
  it('answers 401 without a session on GET and PATCH, and writes nothing', async () => {
    const ana = await ctx.signUp('ana@example.com');
    const before = await profileRow(ctx.pool, ana.id);

    const read = await get();
    expectError(read, 401, 'UNAUTHENTICATED');
    expect(read.headers['cache-control']).toBe('no-store');
    expectError(await patch(undefined, { timezone: 'UTC' }), 401, 'UNAUTHENTICATED');
    expectError(await patch('session=not-a-token', { timezone: 'UTC' }), 401, 'UNAUTHENTICATED');

    expect(await profileRow(ctx.pool, ana.id)).toEqual(before);
  });
});

describe('GET /api/profile (CA1)', () => {
  it('returns the time zone and null days of a new user, without writing', async () => {
    const ana = await ctx.signUp('ana@example.com', 'America/Bogota');
    const before = await profileRow(ctx.pool, ana.id);
    expect(before.available_weekdays).toBeNull();

    const res = await get(ana.cookie);
    expect(res.status).toBe(200);
    expect(res.headers['cache-control']).toBe('no-store');
    expect(res.body).toEqual({ timezone: 'America/Bogota', availableWeekdays: null });
    expect(await profileRow(ctx.pool, ana.id)).toEqual(before);
  });
});

describe('PATCH /api/profile weekdays (CA2, CA3)', () => {
  it.each([
    { input: [3, 1], stored: [1, 3] },
    { input: [6, 0, 5, 1, 4, 2], stored: [0, 1, 2, 4, 5, 6] },
  ])('stores $input in ascending order and returns the full profile', async ({ input, stored }) => {
    const ana = await ctx.signUp('ana@example.com');
    const before = await profileRow(ctx.pool, ana.id);

    const res = await patch(ana.cookie, { availableWeekdays: input });
    expect(res.status).toBe(200);
    expect(res.headers['cache-control']).toBe('no-store');
    expect(res.body).toEqual({ timezone: 'Europe/Madrid', availableWeekdays: stored });

    const after = await profileRow(ctx.pool, ana.id);
    expect(after.available_weekdays).toEqual(stored);
    expect(after.updated_at.getTime()).toBeGreaterThanOrEqual(before.updated_at.getTime());
    expect((await get(ana.cookie)).body).toEqual(res.body);
  });

  it.each([
    ['one day', [1]],
    ['seven days', [0, 1, 2, 3, 4, 5, 6]],
    ['duplicates', [1, 1, 3]],
    ['a day above 6', [1, 7]],
    ['a negative day', [-1, 2]],
    ['a fractional day', [1.5, 2]],
    ['a string day', ['1', 2]],
    ['a boolean day', [true, 2]],
    ['null', null],
  ])('rejects %s with 400 VALIDATION_ERROR and keeps the stored days', async (_name, availableWeekdays) => {
    const ana = await ctx.signUp('ana@example.com');
    expect((await patch(ana.cookie, { availableWeekdays: [2, 4] })).status).toBe(200);
    const before = await profileRow(ctx.pool, ana.id);

    const res = await patch(ana.cookie, { availableWeekdays });
    expectError(res, 400, 'VALIDATION_ERROR');
    const paths = (res.body.error.details.fields as { path: string }[]).map((f) => f.path);
    expect(paths.length).toBeGreaterThan(0);
    expect(paths.every((p) => p.startsWith('body.availableWeekdays'))).toBe(true);
    expect(await profileRow(ctx.pool, ana.id)).toEqual(before);
  });
});

describe('PATCH /api/profile time zone (CA2, CA3)', () => {
  it('accepts a valid IANA zone', async () => {
    const ana = await ctx.signUp('ana@example.com');
    const res = await patch(ana.cookie, { timezone: 'America/Bogota' });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ timezone: 'America/Bogota', availableWeekdays: null });
    expect((await profileRow(ctx.pool, ana.id)).timezone).toBe('America/Bogota');
  });

  it.each(['+01:00', 'Etc/Unknown', `A${'/b'.repeat(40)}`])('rejects %s without changes', async (timezone) => {
    const ana = await ctx.signUp('ana@example.com');
    const before = await profileRow(ctx.pool, ana.id);
    const res = await patch(ana.cookie, { timezone });
    expectError(res, 400, 'VALIDATION_ERROR');
    expect(res.body.error.details.fields).toEqual([expect.objectContaining({ path: 'body.timezone' })]);
    expect(await profileRow(ctx.pool, ana.id)).toEqual(before);
  });
});

describe('partial and combined updates (CA2)', () => {
  it('preserves omitted fields, including unset days', async () => {
    const ana = await ctx.signUp('ana@example.com');

    const zoneOnly = await patch(ana.cookie, { timezone: 'Asia/Tokyo' });
    expect(zoneOnly.body).toEqual({ timezone: 'Asia/Tokyo', availableWeekdays: null });

    const daysOnly = await patch(ana.cookie, { availableWeekdays: [5, 1] });
    expect(daysOnly.body).toEqual({ timezone: 'Asia/Tokyo', availableWeekdays: [1, 5] });

    const zoneAgain = await patch(ana.cookie, { timezone: 'UTC' });
    expect(zoneAgain.body).toEqual({ timezone: 'UTC', availableWeekdays: [1, 5] });

    const both = await patch(ana.cookie, { timezone: 'Europe/Madrid', availableWeekdays: [0, 2, 4] });
    expect(both.body).toEqual({ timezone: 'Europe/Madrid', availableWeekdays: [0, 2, 4] });
    const row = await profileRow(ctx.pool, ana.id);
    expect([row.timezone, row.available_weekdays]).toEqual(['Europe/Madrid', [0, 2, 4]]);
  });

  it('persists neither field when one of them is invalid (approved check 10)', async () => {
    const ana = await ctx.signUp('ana@example.com');
    const before = await profileRow(ctx.pool, ana.id);
    expectError(await patch(ana.cookie, { timezone: 'America/Bogota', availableWeekdays: [1] }), 400, 'VALIDATION_ERROR');
    expectError(await patch(ana.cookie, { timezone: 'Etc/Unknown', availableWeekdays: [1, 3] }), 400, 'VALIDATION_ERROR');
    expect(await profileRow(ctx.pool, ana.id)).toEqual(before);
  });
});

describe('body, content type and CSRF (CA3, CA4)', () => {
  it('rejects an empty object, unknown fields, a non-JSON body and a missing CSRF header without changes', async () => {
    const ana = await ctx.signUp('ana@example.com');
    const before = await profileRow(ctx.pool, ana.id);

    expectError(await patch(ana.cookie, {}), 400, 'VALIDATION_ERROR');
    expectError(await patch(ana.cookie, { timezone: 'UTC', email: 'x@example.com' }), 400, 'VALIDATION_ERROR');

    const textBody = await request(ctx.app())
      .patch('/api/profile')
      .set(CSRF)
      .set('Cookie', ana.cookie)
      .set('Content-Type', 'text/plain')
      .send('{"timezone":"UTC"}');
    expectError(textBody, 415, 'UNSUPPORTED_MEDIA_TYPE');

    const noCsrf = await request(ctx.app())
      .patch('/api/profile')
      .set('Origin', CSRF.Origin)
      .set('Cookie', ana.cookie)
      .send({ timezone: 'UTC' });
    expect(noCsrf.status).toBe(403);

    expect(await profileRow(ctx.pool, ana.id)).toEqual(before);
  });
});

describe('isolation between users (approved check 6)', () => {
  it('only changes the session user, and rejects an attempt to name another user', async () => {
    const ana = await ctx.signUp('ana@example.com');
    const bob = await ctx.signUp('bob@example.com', 'Asia/Tokyo');
    const bobBefore = await profileRow(ctx.pool, bob.id);

    const named = await patch(ana.cookie, { userId: bob.id, timezone: 'UTC' });
    expectError(named, 400, 'VALIDATION_ERROR');
    const viaQuery = await request(ctx.app())
      .patch(`/api/profile?userId=${bob.id}`)
      .set(CSRF)
      .set('Cookie', ana.cookie)
      .send({ timezone: 'UTC' });
    expect(viaQuery.status).toBe(200);

    expect((await profileRow(ctx.pool, ana.id)).timezone).toBe('UTC');
    expect(await profileRow(ctx.pool, bob.id)).toEqual(bobBefore);
    expect((await get(bob.cookie)).body).toEqual({ timezone: 'Asia/Tokyo', availableWeekdays: null });
  });
});

describe('error format (CA7)', () => {
  it('uses the section 4 error body without stack traces or SQL', async () => {
    const ana = await ctx.signUp('ana@example.com');
    const res = await patch(ana.cookie, { availableWeekdays: [1, 1] });
    expectError(res, 400, 'VALIDATION_ERROR');
    expect(res.headers['cache-control']).toBe('no-store');
    expect(JSON.stringify(res.body)).not.toMatch(/SELECT|users|stack|prisma/i);
  });
});
