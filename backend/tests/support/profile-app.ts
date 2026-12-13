import type { Express } from 'express';
import type pg from 'pg';
import request from 'supertest';
import { expect } from 'vitest';
import { createApp } from '../../src/app.js';
import { createAuthRepository } from '../../src/modules/auth/auth.repository.js';
import { createProfileRepository } from '../../src/modules/profile/profile.repository.js';
import { DEV_JWT_SECRET } from '../../src/shared/config.js';
import { createPool } from '../../src/shared/db.js';
import { createPrisma, type PrismaClient } from '../../src/shared/prisma.js';
import { CSRF, ORIGIN, registration, sessionCookie } from './auth-app.js';
import { resolveTestDatabaseUrl, truncateTables } from './test-database.js';

/**
 * Montaje de las pruebas de integración del perfil (DEV-005): la app real con los repositorios de
 * autenticación y de perfil, con Prisma sobre la base `*_test` (salvaguardas de DEV-002).
 */
export { CSRF };

export interface ProfileTestContext {
  pool: pg.Pool;
  prisma: PrismaClient;
  app(): Express;
  /** Registra un usuario por la API real y devuelve su cookie de sesión y su id. */
  signUp(email: string, timezone?: string): Promise<{ cookie: string; id: string }>;
  reset(): Promise<void>;
  close(): Promise<void>;
}

export function profileTestContext(): ProfileTestContext {
  const pool = createPool(resolveTestDatabaseUrl(process.env));
  const prisma = createPrisma(pool);
  const authRepository = createAuthRepository(prisma);
  const profileRepository = createProfileRepository(prisma);

  const app = () =>
    createApp({
      config: { nodeEnv: 'test', appOrigin: ORIGIN, jwtSecret: DEV_JWT_SECRET },
      checkDatabase: async () => undefined,
      authRepository,
      profileRepository,
    });

  return {
    pool,
    prisma,
    app,
    async signUp(email, timezone = 'Europe/Madrid') {
      // Una app nueva por registro: cada una tiene su propio contador del límite de registros.
      const res = await request(app()).post('/api/auth/register').set(CSRF).send(registration(email, { timezone }));
      expect(res.status).toBe(201);
      return { cookie: sessionCookie(res), id: res.body.user.id as string };
    },
    reset: () => truncateTables(pool, ['users']),
    close: async () => {
      await prisma.$disconnect();
      await pool.end();
    },
  };
}

export interface ProfileRow {
  timezone: string;
  available_weekdays: number[] | null;
  updated_at: Date;
}

/** Fila de `users` leída directamente con SQL, para comprobar lo que de verdad se guardó. */
export async function profileRow(pool: pg.Pool, id: string): Promise<ProfileRow> {
  const { rows } = await pool.query<ProfileRow>(
    'SELECT timezone, available_weekdays, updated_at FROM users WHERE id = $1',
    [id],
  );
  if (!rows[0]) throw new Error(`no users row for ${id}`);
  return rows[0];
}

/**
 * Espera, de forma acotada, a que `count` sesiones de la base de pruebas estén esperando un bloqueo
 * de fila. Es la sincronización determinista de las pruebas de concurrencia: no se usan pausas
 * fijas como prueba. Falla si no se alcanza antes de `timeoutMs`.
 */
export async function waitForLockWaiters(pool: pg.Pool, count: number, timeoutMs = 3000): Promise<string[]> {
  const deadline = Date.now() + timeoutMs;
  for (;;) {
    // Devuelve las sentencias que esperan: permiten comprobar cuál toma el bloqueo.
    const { rows } = await pool.query<{ query: string }>(
      `SELECT query FROM pg_stat_activity
        WHERE datname = current_database() AND wait_event_type = 'Lock' AND pid <> pg_backend_pid()`,
    );
    if (rows.length >= count) return rows.map((row) => row.query);
    if (Date.now() > deadline) throw new Error(`expected ${count} lock waiter(s), saw ${rows.length}`);
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
}
