import request from 'supertest';
import { afterAll, describe, expect, it, vi } from 'vitest';
import { createApp } from '../../src/app.js';
import { DEV_JWT_SECRET } from '../../src/shared/config.js';
import { createDatabaseCheck, createPool } from '../../src/shared/db.js';
import { unusedAuthRepository as authRepository } from '../support/auth-stubs.js';
import { resolveTestDatabaseUrl } from '../support/test-database.js';

const config = { nodeEnv: 'test', appOrigin: 'http://localhost:5173', jwtSecret: DEV_JWT_SECRET } as const;

describe('GET /api/health against a real PostgreSQL', () => {
  // QA-M11-001 (QA-02): la base de pruebas, con las mismas salvaguardas que el resto de la integración.
  const pool = createPool(resolveTestDatabaseUrl(process.env));
  // Puerto 1: siempre cerrado, simula una base de datos caída.
  const deadPool = createPool('postgres://calicoach:calicoach@127.0.0.1:1/calicoach');

  afterAll(async () => {
    await Promise.all([pool.end(), deadPool.end()]);
  });

  it('responds 200 when PostgreSQL is reachable', async () => {
    const app = createApp({ config, authRepository, checkDatabase: createDatabaseCheck(pool) });

    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok', database: 'up' });
    // QA-M11-001 (QA-02): la comprobación se hace en la base de pruebas, nunca en la de desarrollo.
    const { rows } = await pool.query<{ db: string }>('SELECT current_database() AS db');
    expect(rows[0]?.db).toMatch(/_test$/);
  });

  it('responds 503 when PostgreSQL is unreachable', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const app = createApp({ config, authRepository, checkDatabase: createDatabaseCheck(deadPool) });

    const res = await request(app).get('/api/health');

    expect(res.status).toBe(503);
    expect(res.body.error.code).toBe('TEMPORARILY_UNAVAILABLE');
  });
});
