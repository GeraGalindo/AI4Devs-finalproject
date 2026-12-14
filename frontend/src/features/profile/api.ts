import { apiRequest, isRecord } from '../../shared/api/client';

/**
 * Perfil del usuario (readme.md, sección 4, "Perfil"; DEV-005 en el backend, DEV-008 en la SPA).
 * `availableWeekdays` es `null` hasta que el usuario configura sus días; si no, de 2 a 6 días
 * distintos de 0 a 6 (0 = domingo), en orden ascendente.
 */
export interface Profile {
  timezone: string;
  availableWeekdays: number[] | null;
}

/** Cuerpo de `PATCH /api/profile`: solo los campos que cambian (al menos uno). */
export interface ProfileChanges {
  availableWeekdays?: number[];
  timezone?: string;
}

const isWeekday = (value: unknown): value is number => Number.isInteger(value) && (value as number) >= 0 && (value as number) <= 6;

/** `{ timezone, availableWeekdays }`, la forma de `GET` y `PATCH /api/profile`. Sin campos de más. */
export function parseProfile(body: unknown): Profile {
  if (
    !isRecord(body) ||
    typeof body.timezone !== 'string' ||
    !(body.availableWeekdays === null || (Array.isArray(body.availableWeekdays) && body.availableWeekdays.every(isWeekday)))
  ) {
    throw new TypeError('Invalid profile');
  }
  return {
    timezone: body.timezone,
    availableWeekdays: body.availableWeekdays === null ? null : [...(body.availableWeekdays as number[])],
  };
}

/** `GET /api/profile`: `200` con el perfil, o `401`. */
export function getProfile(signal?: AbortSignal): Promise<Profile> {
  return apiRequest('GET', '/api/profile', { parse: parseProfile, ...(signal ? { signal } : {}) });
}

/**
 * `PATCH /api/profile`: `200` con el perfil completo. Errores: `400`, `401`, `403`,
 * `409 AVAILABILITY_LOCKED`, `415` y `503`. El cliente pone la cabecera CSRF.
 */
export function updateProfile(changes: ProfileChanges, signal?: AbortSignal): Promise<Profile> {
  return apiRequest('PATCH', '/api/profile', { body: changes, parse: parseProfile, ...(signal ? { signal } : {}) });
}
