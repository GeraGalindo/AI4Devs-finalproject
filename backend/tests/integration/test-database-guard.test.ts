import pg from 'pg';
import { afterAll, describe, expect, it } from 'vitest';
import { resolveTestDatabaseUrl, TestDatabaseGuardError, truncateTables } from '../support/test-database.js';

const BASE = 'postgres://calicoach:calicoach@localhost:5432';

describe('test database guard (DEV-002, D4)', () => {
  it('requires TEST_DATABASE_URL', () => {
    expect(() => resolveTestDatabaseUrl({ DATABASE_URL: `${BASE}/calicoach` })).toThrow(TestDatabaseGuardError);
  });

  it('rejects a database whose name does not end with _test', () => {
    expect(() => resolveTestDatabaseUrl({ TEST_DATABASE_URL: `${BASE}/calicoach` })).toThrow(/must end with _test/);
  });

  it('rejects TEST_DATABASE_URL pointing to the same database as DATABASE_URL', () => {
    const url = `${BASE}/calicoach_test`;
    expect(() => resolveTestDatabaseUrl({ TEST_DATABASE_URL: url, DATABASE_URL: url })).toThrow(/same database/);
  });

  it('accepts a separate *_test database', () => {
    const env = { TEST_DATABASE_URL: `${BASE}/calicoach_test`, DATABASE_URL: `${BASE}/calicoach` };
    expect(resolveTestDatabaseUrl(env)).toBe(env.TEST_DATABASE_URL);
  });

  // QA-M11-001 (QA-02): localhost, 127.0.0.1 y ::1 son el mismo servidor; el puerto por defecto es 5432.
  it.each([
    ['127.0.0.1 vs localhost', 'postgres://u:p@127.0.0.1:5432/shared_test', 'postgres://x:y@localhost:5432/shared_test'],
    ['[::1] vs localhost', 'postgres://u:p@[::1]:5432/shared_test', 'postgres://x:y@localhost/shared_test'],
    ['implicit vs explicit default port', 'postgres://u:p@localhost/shared_test', 'postgres://x:y@localhost:5432/shared_test'],
  ])('rejects the same database written with another local alias (%s)', (_label, testUrl, devUrl) => {
    expect(() => resolveTestDatabaseUrl({ TEST_DATABASE_URL: testUrl, DATABASE_URL: devUrl })).toThrow(/same database/);
  });

  it('accepts a database with the same name on another local port (another server)', () => {
    const env = { TEST_DATABASE_URL: 'postgres://u:p@localhost:5433/shared_test', DATABASE_URL: 'postgres://u:p@localhost:5432/shared_test' };
    expect(resolveTestDatabaseUrl(env)).toBe(env.TEST_DATABASE_URL);
  });

  it.each(['db.example.com', '10.0.0.5'])('rejects a non-local host (%s), without showing credentials', (host) => {
    const attempt = () => resolveTestDatabaseUrl({ TEST_DATABASE_URL: `postgres://calicoach:s3cret@${host}:5432/calicoach_test` });
    expect(attempt).toThrow(/only a local PostgreSQL/);
    expect(attempt).not.toThrow(/s3cret/);
  });

  describe('truncateTables', () => {
    const devUrl = process.env.DATABASE_URL;
    const devPool = devUrl ? new pg.Pool({ connectionString: devUrl, max: 1 }) : undefined;
    const reason = 'DATABASE_URL is not set, so the refusal to truncate the development database cannot be checked';

    afterAll(async () => {
      await devPool?.end();
    });

    if (devPool || process.env.CI) {
      // Comprueba current_database() en el servidor antes de ejecutar nada: no llega a emitir TRUNCATE.
      // En CI es obligatoria (QA-M11-001): sin DATABASE_URL falla en lugar de omitirse en silencio.
      it('refuses to truncate when connected to the development database', async () => {
        if (!devPool || !devUrl) throw new Error(`${reason}; it is required in CI`);
        // Si DATABASE_URL fuera también una base *_test, la prueba la vaciaría: se niega antes de llamar.
        expect(new URL(devUrl).pathname, 'DATABASE_URL must not be a *_test database').not.toMatch(/_test$/);
        await expect(truncateTables(devPool, ['users'])).rejects.toThrow(/not a \*_test database/);
      });
    } else {
      // Solo en local: queda visible como omitida, con el motivo en el nombre.
      it.skip(`refuses to truncate when connected to the development database (skipped locally: ${reason})`, () => {});
    }
  });
});
