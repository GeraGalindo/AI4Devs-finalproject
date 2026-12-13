import type { PrismaClient } from '../../shared/prisma.js';

/**
 * Acceso a `users` para el perfil (DEV-005), con Prisma sobre el pool compartido. Solo lo usa el
 * servicio de este módulo; nunca el de `auth`, que tiene su propio repositorio.
 *
 * - Siempre filtra por el `userId` de la sesión, con SQL parametrizado.
 * - `available_weekdays`: Prisma 7 lee como `[]` un `NULL` de PostgreSQL; aquí se convierte en
 *   `null` (3.2 y D1 de DEV-002). El CHECK impide guardar `'{}'`, así que `[]` siempre es `NULL`.
 * - La actualización es una transacción `READ COMMITTED` que bloquea la fila con
 *   `SELECT … FOR UPDATE` antes de escribir (preparada para el bloqueo de días de DP-06, que se
 *   conecta en DEV-016) y fija `SET LOCAL lock_timeout = '5s'` (2.2; D1-A de DEV-005). Un tiempo de
 *   espera agotado (`55P03`) o un *deadlock* (`40P01`) → `ProfileTemporarilyUnavailableError`, sin
 *   reintento: el reintento común es de DEV-021.
 * - Errores: los de Prisma pueden llevar en el mensaje los argumentos de la consulta. Nunca salen
 *   de aquí: se sustituyen por errores propios, sin la causa encadenada.
 */
export interface Profile {
  timezone: string;
  availableWeekdays: number[] | null;
}

/** Campos que cambian; los que faltan se conservan. Los días ya llegan validados y ordenados. */
export interface ProfileChanges {
  timezone?: string;
  availableWeekdays?: number[];
}

export interface ProfileRepository {
  /** Solo lectura: no escribe ni reconcilia (API-45). `null` si el usuario no existe. */
  findProfile(userId: string): Promise<Profile | null>;
  /** Actualización parcial con la fila bloqueada. `null` si el usuario no existe. */
  updateProfile(userId: string, changes: ProfileChanges): Promise<Profile | null>;
}

/** Tiempo de espera de bloqueos de cada transacción (2.2, "Tratamiento de errores de bloqueo"). */
export const LOCK_TIMEOUT = '5s';

/**
 * Límite de Prisma para la transacción interactiva. Tiene que superar `LOCK_TIMEOUT`: si no,
 * Prisma la cancelaría antes de que PostgreSQL devolviera `55P03` (su valor por defecto son 5 s).
 */
const TRANSACTION_TIMEOUT_MS = 15_000;

/** SQLSTATE de los fallos de bloqueo que se convierten en `503` (D1-A). */
const LOCK_FAILURE_CODES = new Set(['55P03', '40P01']);

export class ProfileTemporarilyUnavailableError extends Error {
  override name = 'ProfileTemporarilyUnavailableError';
}

export class ProfileRepositoryError extends Error {
  override name = 'ProfileRepositoryError';
}

/**
 * Busca el SQLSTATE de un fallo de bloqueo en el error que lanza Prisma. Con Prisma 7.10.1 y el
 * adaptador `pg`, dentro de una transacción interactiva los dos llegan como
 * `PrismaClientKnownRequestError` con código `P2010`, y el SQLSTATE está en
 * `err.meta.driverAdapterError.cause.originalCode` (observado en DEV-005 contra PostgreSQL 17).
 * El adaptador clasifica `40P01` como `TransactionWriteConflict` y `55P03` como error genérico, así
 * que la forma intermedia cambia. Para no depender de una ruta interna de Prisma, el error se
 * recorre en profundidad, de forma acotada, buscando `originalCode` o `code`.
 */
export function lockFailureCode(err: unknown): string | undefined {
  const seen = new Set<unknown>();
  const pending: { value: unknown; depth: number }[] = [{ value: err, depth: 0 }];
  while (pending.length > 0) {
    const { value, depth } = pending.pop()!;
    if (typeof value !== 'object' || value === null || seen.has(value) || depth > 6) continue;
    seen.add(value);
    for (const key of ['originalCode', 'code'] as const) {
      const code = (value as Record<string, unknown>)[key];
      if (typeof code === 'string' && LOCK_FAILURE_CODES.has(code)) return code;
    }
    for (const child of Object.values(value)) pending.push({ value: child, depth: depth + 1 });
    if (value instanceof Error && value.cause !== undefined) pending.push({ value: value.cause, depth: depth + 1 });
  }
  return undefined;
}

function prismaCode(err: unknown): string | undefined {
  if (typeof err === 'object' && err !== null && 'code' in err && typeof err.code === 'string') return err.code;
  return undefined;
}

/** Sustituye un error de Prisma por otro sin datos de la consulta. */
function sanitized(operation: string, err: unknown): Error {
  const lockCode = lockFailureCode(err);
  if (lockCode) return new ProfileTemporarilyUnavailableError(`users.${operation} lock failure (${lockCode})`);
  const name = err instanceof Error ? err.name : typeof err;
  const code = prismaCode(err);
  return new ProfileRepositoryError(`users.${operation} failed (${name}${code ? ` ${code}` : ''})`);
}

const profileSelect = { timezone: true, availableWeekdays: true } as const;

function toProfile(row: { timezone: string; availableWeekdays: number[] }): Profile {
  return {
    timezone: row.timezone,
    availableWeekdays: row.availableWeekdays.length === 0 ? null : row.availableWeekdays,
  };
}

export function createProfileRepository(prisma: PrismaClient): ProfileRepository {
  return {
    async findProfile(userId) {
      try {
        const row = await prisma.user.findUnique({ where: { id: userId }, select: profileSelect });
        return row ? toProfile(row) : null;
      } catch (err) {
        throw sanitized('findProfile', err);
      }
    },

    async updateProfile(userId, changes) {
      try {
        return await prisma.$transaction(
          async (tx) => {
            // `SET` no admite parámetros; el valor es una constante del código, no una entrada.
            await tx.$executeRawUnsafe(`SET LOCAL lock_timeout = '${LOCK_TIMEOUT}'`);
            const locked = await tx.$queryRaw<{ id: string }[]>`
              SELECT id FROM users WHERE id = ${userId}::uuid FOR UPDATE`;
            if (locked.length === 0) return null;

            const data: ProfileChanges = {};
            if (changes.timezone !== undefined) data.timezone = changes.timezone;
            if (changes.availableWeekdays !== undefined) data.availableWeekdays = changes.availableWeekdays;
            // `update` de Prisma mantiene `updated_at` (`@updatedAt`).
            const row = await tx.user.update({ where: { id: userId }, data, select: profileSelect });
            return toProfile(row);
          },
          { timeout: TRANSACTION_TIMEOUT_MS },
        );
      } catch (err) {
        throw sanitized('updateProfile', err);
      }
    },
  };
}
