import { z } from 'zod';
import { timeZoneSchema } from '../../shared/validation/time-zone.js';

/**
 * Esquemas de entrada del perfil (DEV-005; sección 4, "Perfil"). Estrictos: un campo desconocido
 * → 400 VALIDATION_ERROR con `details.fields` (API-37).
 */

/** Días de la semana: enteros de 0 a 6, con 0 = domingo (sección 4, convenciones; 3.1). */
export const MIN_WEEKDAYS = 2;
export const MAX_WEEKDAYS = 6;

const weekdaySchema = z.number().int().min(0).max(6);

/**
 * De 2 a 6 días **distintos** (HU-06). Los repetidos se rechazan, no se deduplican (D3-A).
 * El resultado se guarda y se devuelve en orden ascendente (D3-A), así que `[5, 1, 3]` queda
 * `[1, 3, 5]`. El CHECK `users_available_weekdays_chk` no comprueba la unicidad: la garantiza este
 * esquema. `null` no se admite: el contrato solo acepta un array.
 */
export const availableWeekdaysSchema = z
  .array(weekdaySchema)
  .min(MIN_WEEKDAYS)
  .max(MAX_WEEKDAYS)
  .refine((days) => new Set(days).size === days.length, { message: 'Weekdays must be distinct' })
  .transform((days) => [...days].sort((a, b) => a - b));

/** `PATCH /api/profile`: al menos uno de los dos campos; los omitidos no cambian. */
export const updateProfileBodySchema = z
  .strictObject({
    availableWeekdays: availableWeekdaysSchema.optional(),
    timezone: timeZoneSchema.optional(),
  })
  .refine((body) => body.availableWeekdays !== undefined || body.timezone !== undefined, {
    message: 'At least one of availableWeekdays or timezone is required',
  });

export type UpdateProfileInput = z.infer<typeof updateProfileBodySchema>;
