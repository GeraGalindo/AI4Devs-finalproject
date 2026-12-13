import {
  canonicalWeekdays,
  changesFrom,
  draftFrom,
  profileIncludes,
  timezoneProblem,
  toggleWeekday,
  WEEKDAY_ORDER,
  weekdaysProblem,
} from './profileForm';

describe('profileForm (DEV-008)', () => {
  it('shows Monday to Sunday with the contract values (1–6 and 0)', () => {
    expect(WEEKDAY_ORDER).toEqual([1, 2, 3, 4, 5, 6, 0]);
  });

  it('keeps the backend canonical order: ascending, 0 = Sunday first', () => {
    expect(canonicalWeekdays([5, 1, 3])).toEqual([1, 3, 5]);
    expect(canonicalWeekdays([0, 6, 1])).toEqual([0, 1, 6]);
    expect(toggleWeekday([1, 3], 0)).toEqual([0, 1, 3]);
    expect(toggleWeekday([0, 1, 3], 0)).toEqual([1, 3]);
  });

  it.each([
    [[], 'tooFew'],
    [[1], 'tooFew'],
    [[1, 2], undefined],
    [[1, 2, 3, 4, 5, 6], undefined],
    [[0, 1, 2, 3, 4, 5, 6], 'tooMany'],
  ])('weekdays %j → %s', (days, problem) => {
    expect(weekdaysProblem(days)).toBe(problem);
  });

  it.each([
    ['', 'required'],
    ['Europe/Madrid', undefined],
    ['UTC', undefined],
    ['+01:00', 'invalid'],
    ['Not/AZone', 'invalid'],
  ])('time zone "%s" → %s', (value, problem) => {
    expect(timezoneProblem(value)).toBe(problem);
  });

  it('builds a partial PATCH with only the changed fields', () => {
    const confirmed = { timezone: 'Europe/Madrid', availableWeekdays: [1, 3, 5] };
    expect(changesFrom(draftFrom(confirmed), confirmed)).toEqual({});
    expect(changesFrom({ availableWeekdays: [5, 3, 1], timezone: 'Europe/Madrid' }, confirmed)).toEqual({});
    expect(changesFrom({ availableWeekdays: [5, 0, 1, 3], timezone: 'Europe/Madrid' }, confirmed)).toEqual({ availableWeekdays: [0, 1, 3, 5] });
    expect(changesFrom({ availableWeekdays: [1, 3, 5], timezone: 'UTC' }, confirmed)).toEqual({ timezone: 'UTC' });
  });

  it('with days not set yet, sends days only once some are chosen', () => {
    const confirmed = { timezone: 'UTC', availableWeekdays: null };
    expect(draftFrom(confirmed)).toEqual({ availableWeekdays: [], timezone: 'UTC' });
    expect(changesFrom({ availableWeekdays: [], timezone: 'Europe/Madrid' }, confirmed)).toEqual({ timezone: 'Europe/Madrid' });
    expect(changesFrom({ availableWeekdays: [2, 4], timezone: 'UTC' }, confirmed)).toEqual({ availableWeekdays: [2, 4] });
  });

  it('tells whether the server profile already includes some changes', () => {
    const server = { timezone: 'UTC', availableWeekdays: [0, 1, 3] };
    expect(profileIncludes(server, { availableWeekdays: [3, 1, 0] })).toBe(true);
    expect(profileIncludes(server, { timezone: 'UTC', availableWeekdays: [0, 1, 3] })).toBe(true);
    expect(profileIncludes(server, { timezone: 'Europe/Madrid' })).toBe(false);
    expect(profileIncludes(server, { availableWeekdays: [1, 3] })).toBe(false);
    expect(profileIncludes({ timezone: 'UTC', availableWeekdays: null }, { availableWeekdays: [1, 3] })).toBe(false);
  });
});
