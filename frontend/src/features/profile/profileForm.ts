import { isIanaTimeZone } from '../auth/timeZones';
import type { Profile, ProfileChanges } from './api';

/**
 * Reglas del formulario de perfil (DEV-008). Son las del backend (`profile.schemas.ts`): de 2 a 6
 * días distintos de 0 a 6 y una zona IANA válida. El backend manda: sus `400` se muestran igual.
 */
export const MIN_WEEKDAYS = 2;
export const MAX_WEEKDAYS = 6;

/** Orden de la interfaz: de lunes a domingo (decisión menor del Prompt 54). Los valores no cambian. */
export const WEEKDAY_ORDER = [1, 2, 3, 4, 5, 6, 0] as const;
export type Weekday = (typeof WEEKDAY_ORDER)[number];

/** Borrador del formulario: lo que el usuario está editando, separado del perfil confirmado. */
export interface ProfileDraft {
  availableWeekdays: number[];
  timezone: string;
}

/** Orden canónico del backend: ascendente (0 = domingo primero). */
export function canonicalWeekdays(days: readonly number[]): number[] {
  return [...new Set(days)].sort((a, b) => a - b);
}

export function toggleWeekday(days: readonly number[], day: Weekday): number[] {
  return canonicalWeekdays(days.includes(day) ? days.filter((d) => d !== day) : [...days, day]);
}

export type WeekdaysProblem = 'tooFew' | 'tooMany';

export function weekdaysProblem(days: readonly number[]): WeekdaysProblem | undefined {
  if (days.length < MIN_WEEKDAYS) return 'tooFew';
  if (days.length > MAX_WEEKDAYS) return 'tooMany';
  return undefined;
}

export type TimezoneProblem = 'required' | 'invalid';

export function timezoneProblem(value: string): TimezoneProblem | undefined {
  if (value === '') return 'required';
  return isIanaTimeZone(value) ? undefined : 'invalid';
}

export function draftFrom(profile: Profile): ProfileDraft {
  return { availableWeekdays: profile.availableWeekdays ?? [], timezone: profile.timezone };
}

const sameDays = (a: readonly number[], b: readonly number[]) =>
  a.length === b.length && canonicalWeekdays(a).every((day, i) => day === canonicalWeekdays(b)[i]);

/**
 * El `PATCH` parcial: solo los campos que difieren del perfil confirmado. Los días se envían en
 * orden canónico. Sin cambios → `{}`.
 */
export function changesFrom(draft: ProfileDraft, confirmed: Profile): ProfileChanges {
  const changes: ProfileChanges = {};
  const confirmedDays = confirmed.availableWeekdays;
  if (confirmedDays === null ? draft.availableWeekdays.length > 0 : !sameDays(draft.availableWeekdays, confirmedDays)) {
    changes.availableWeekdays = canonicalWeekdays(draft.availableWeekdays);
  }
  if (draft.timezone !== confirmed.timezone) changes.timezone = draft.timezone;
  return changes;
}

/** ¿El perfil del servidor ya contiene estos cambios? Para conciliar una escritura dudosa. */
export function profileIncludes(profile: Profile, changes: ProfileChanges): boolean {
  if (changes.timezone !== undefined && profile.timezone !== changes.timezone) return false;
  if (changes.availableWeekdays !== undefined) {
    if (profile.availableWeekdays === null || !sameDays(profile.availableWeekdays, changes.availableWeekdays)) return false;
  }
  return true;
}
