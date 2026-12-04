import { execFileSync } from 'node:child_process';
import pg from 'pg';

/**
 * Salvaguardas de la base de pruebas (DEV-002, D4). Las pruebas de integración solo se
 * ejecutan contra una base desechable cuyo nombre termina en `_test`, distinta de la de
 * desarrollo, para que ninguna operación destructiva alcance `DATABASE_URL`.
 */

const TEST_DATABASE_NAME = /^[a-z0-9_]+_test$/;

/**
 * Hosts locales (QA-M11-001, QA-02): las pruebas de integración solo usan un PostgreSQL local, y
 * estos nombres son el mismo servidor al comparar con `DATABASE_URL`. `URL.hostname` deja `[::1]`.
 */
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);

interface DatabaseId {
  host: string;
  port: string;
  name: string;
}

function databaseId(url: URL): DatabaseId {
  return { host: url.hostname, port: url.port || '5432', name: databaseName(url) };
}

function sameDatabase(a: DatabaseId, b: DatabaseId): boolean {
  return a.name === b.name && a.port === b.port && (a.host === b.host || (LOCAL_HOSTS.has(a.host) && LOCAL_HOSTS.has(b.host)));
}

export class TestDatabaseGuardError extends Error {
  override name = 'TestDatabaseGuardError';
}

/**
 * Devuelve `TEST_DATABASE_URL` si apunta a una base `*_test` de un PostgreSQL local, distinta de
 * `DATABASE_URL` (también escrita con otro alias local o sin el puerto por defecto). Una base de
 * E2E nunca coincide: su nombre debe terminar en `_e2e` (`e2e/support/e2e-database.ts`).
 */
export function resolveTestDatabaseUrl(env: NodeJS.ProcessEnv): string {
  const testUrl = env.TEST_DATABASE_URL;
  if (!testUrl) {
    throw new TestDatabaseGuardError(
      'Integration tests require TEST_DATABASE_URL pointing to a *_test database (see backend/.env.example)',
    );
  }
  const test = databaseId(parseUrl(testUrl, 'TEST_DATABASE_URL'));
  if (!TEST_DATABASE_NAME.test(test.name)) {
    throw new TestDatabaseGuardError(`Refusing to use "${test.name}" for tests: the database name must end with _test`);
  }
  if (!LOCAL_HOSTS.has(test.host)) {
    throw new TestDatabaseGuardError(`Refusing to use host "${test.host}" for tests: only a local PostgreSQL is allowed`);
  }
  if (env.DATABASE_URL && sameDatabase(test, databaseId(parseUrl(env.DATABASE_URL, 'DATABASE_URL')))) {
    throw new TestDatabaseGuardError('Refusing to run tests: TEST_DATABASE_URL points to the same database as DATABASE_URL');
  }
  return testUrl;
}

/** Crea la base de pruebas si no existe y aplica las migraciones versionadas con `migrate deploy`. */
export async function prepareTestDatabase(testUrl: string): Promise<void> {
  const url = parseUrl(testUrl, 'TEST_DATABASE_URL');
  const dbName = databaseName(url);
  if (!TEST_DATABASE_NAME.test(dbName)) {
    throw new TestDatabaseGuardError(`Refusing to prepare "${dbName}": the database name must end with _test`);
  }
  const maintenance = new URL(url);
  maintenance.pathname = '/postgres';
  const client = new pg.Client({ connectionString: maintenance.toString() });
  await client.connect();
  try {
    const { rowCount } = await client.query('SELECT 1 FROM pg_database WHERE datname = $1', [dbName]);
    // El nombre ya está validado por la expresión regular, así que es seguro como identificador.
    if (!rowCount) await client.query(`CREATE DATABASE "${dbName}"`);
  } finally {
    await client.end();
  }
  // QA-M11-001 (QA-02): antes de migrar, el servidor confirma que la conexión está en esa base.
  const target = new pg.Client({ connectionString: testUrl });
  await target.connect();
  try {
    const { rows } = await target.query<{ db: string }>('SELECT current_database() AS db');
    if (rows[0]?.db !== dbName) {
      throw new TestDatabaseGuardError(`Refusing to migrate: connected to "${rows[0]?.db ?? ''}" instead of "${dbName}"`);
    }
  } finally {
    await target.end();
  }
  execFileSync('npx', ['prisma', 'migrate', 'deploy'], {
    env: { ...process.env, DATABASE_URL: testUrl },
    stdio: 'pipe',
  });
}

/** Vacía las tablas indicadas solo si la conexión está realmente en una base `*_test`. */
export async function truncateTables(pool: pg.Pool, tables: readonly string[]): Promise<void> {
  const { rows } = await pool.query<{ db: string }>('SELECT current_database() AS db');
  const db = rows[0]?.db ?? '';
  if (!TEST_DATABASE_NAME.test(db)) {
    throw new TestDatabaseGuardError(`Refusing to truncate tables in "${db}": not a *_test database`);
  }
  await pool.query(`TRUNCATE ${tables.map((t) => `"${t}"`).join(', ')}`);
}

function parseUrl(value: string, name: string): URL {
  try {
    return new URL(value);
  } catch {
    throw new TestDatabaseGuardError(`${name} is not a valid URL`);
  }
}

function databaseName(url: URL): string {
  return decodeURIComponent(url.pathname.replace(/^\//, ''));
}
