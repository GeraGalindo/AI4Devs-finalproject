import { z } from 'zod';

/**
 * Validación de zonas horarias IANA, compartida por los módulos `auth` (registro, DEV-004) y
 * `profile` (DEV-005). Extraída sin cambios de `auth.schemas.ts` (decisión D2-A de DEV-005), que
 * la sigue reexportando. El frontend aplica la misma regla en `features/auth/timeZones.ts`.
 */

/**
 * Forma de un identificador IANA: el primer segmento solo con letras, dígitos y `_`
 * (`UTC`, `Europe`, `EST5EDT`); los siguientes admiten además `+` y `-` (`Etc/GMT+5`,
 * `America/Port-au-Prince`). Así se rechazan los desfases (`+01:00`, `-05:00`, `UTC+1`), que
 * `Intl` acepta pero PostgreSQL interpreta con el signo invertido (convención POSIX).
 */
const IANA_TIME_ZONE_SHAPE = /^[A-Za-z][A-Za-z0-9_]*(\/[A-Za-z0-9_+-]+)*$/;
export const TIME_ZONE_MAX_LENGTH = 64;

/**
 * D7 de DEV-004: zona IANA reconocida por `Intl.DateTimeFormat`, incluida `UTC`. Se guarda tal
 * como llega, sin normalizarla (`Intl` y PostgreSQL resuelven igual los nombres, también en
 * minúsculas).
 */
export function isIanaTimeZone(value: string): boolean {
  if (value.length > TIME_ZONE_MAX_LENGTH || !IANA_TIME_ZONE_SHAPE.test(value)) return false;
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: value });
    return true;
  } catch {
    return false;
  }
}

export const timeZoneSchema = z.string().refine(isIanaTimeZone, {
  message: 'Must be an IANA time zone such as Europe/Madrid',
});
