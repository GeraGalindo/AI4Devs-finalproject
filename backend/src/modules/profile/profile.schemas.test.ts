import { describe, expect, it } from 'vitest';
import * as sharedTimeZone from '../../shared/validation/time-zone.js';
import * as authSchemas from '../auth/auth.schemas.js';
import { updateProfileBodySchema } from './profile.schemas.js';

/** Rutas de los campos rechazados, como las publica `validate()` en `details.fields` (sin `body.`). */
function rejectedPaths(body: unknown): string[] {
  const result = updateProfileBodySchema.safeParse(body);
  expect(result.success).toBe(false);
  return result.success ? [] : result.error.issues.map((issue) => issue.path.map(String).join('.'));
}

describe('PATCH /api/profile body (DEV-005)', () => {
  it.each([
    { input: [1, 3], stored: [1, 3] },
    { input: [5, 1, 3], stored: [1, 3, 5] },
    { input: [6, 5, 4, 3, 2, 1], stored: [1, 2, 3, 4, 5, 6] },
    { input: [0, 6], stored: [0, 6] },
  ])('accepts $input and normalises it to ascending order $stored (D3-A)', ({ input, stored }) => {
    expect(updateProfileBodySchema.parse({ availableWeekdays: input })).toEqual({ availableWeekdays: stored });
  });

  it.each([
    ['one day', [1]],
    ['seven days', [0, 1, 2, 3, 4, 5, 6]],
    ['duplicates (rejected, not deduplicated)', [1, 1, 3]],
    ['a day above 6', [1, 7]],
    ['a negative day', [-1, 2]],
    ['a fractional day', [1.5, 2]],
    ['a string day', ['1', 2]],
    ['a boolean day', [true, 2]],
    ['null', null],
    ['an object', { 0: 1, 1: 2 }],
  ])('rejects availableWeekdays with %s', (_name, availableWeekdays) => {
    const paths = rejectedPaths({ availableWeekdays });
    expect(paths.every((p) => p.startsWith('availableWeekdays'))).toBe(true);
  });

  it.each(['+01:00', 'Etc/Unknown', `A${'/b'.repeat(40)}`, '', 42, null])('rejects the time zone %j', (timezone) => {
    expect(rejectedPaths({ timezone })).toEqual(['timezone']);
  });

  it('requires at least one supported field and rejects unknown ones', () => {
    expect(rejectedPaths({})).toEqual(['']);
    expect(rejectedPaths({ timezone: 'UTC', userId: '00000000-0000-0000-0000-000000000000' })).toEqual(['']);
  });

  it('rejects the whole body when one field is valid and the other is not', () => {
    expect(rejectedPaths({ timezone: 'America/Bogota', availableWeekdays: [1] })).toEqual(['availableWeekdays']);
  });
});

describe('time zone validation extraction (D2-A)', () => {
  it('keeps the authentication module using the very same validator', () => {
    expect(authSchemas.timeZoneSchema).toBe(sharedTimeZone.timeZoneSchema);
    expect(authSchemas.isIanaTimeZone).toBe(sharedTimeZone.isIanaTimeZone);
    expect(authSchemas.TIME_ZONE_MAX_LENGTH).toBe(64);
  });
});
