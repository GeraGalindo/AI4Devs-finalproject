import { ApiError } from '../../shared/api/client';
import { getProfile, parseProfile, updateProfile } from './api';

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('profile API (DEV-008; readme.md section 4, "Perfil")', () => {
  it('parses the profile and copies the days', () => {
    const body = { timezone: 'Europe/Madrid', availableWeekdays: [1, 3, 5] };
    const profile = parseProfile(body);
    expect(profile).toEqual(body);
    expect(profile.availableWeekdays).not.toBe(body.availableWeekdays);
    expect(parseProfile({ timezone: 'UTC', availableWeekdays: null })).toEqual({ timezone: 'UTC', availableWeekdays: null });
  });

  it.each([
    ['not an object', []],
    ['missing timezone', { availableWeekdays: [1, 2] }],
    ['days not an array', { timezone: 'UTC', availableWeekdays: '1,2' }],
    ['a day out of range', { timezone: 'UTC', availableWeekdays: [1, 7] }],
    ['a non-integer day', { timezone: 'UTC', availableWeekdays: [1, 2.5] }],
  ])('rejects %s', (_label, body) => {
    expect(() => parseProfile(body)).toThrow(TypeError);
  });

  it('GET /api/profile: same origin, no body and no CSRF header', async () => {
    const fetchMock = vi.fn(async () => json(200, { timezone: 'UTC', availableWeekdays: null }));
    vi.stubGlobal('fetch', fetchMock);
    await expect(getProfile()).resolves.toEqual({ timezone: 'UTC', availableWeekdays: null });
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('/api/profile');
    expect(init).toMatchObject({ method: 'GET', credentials: 'same-origin' });
    expect(init.body).toBeUndefined();
    expect(init.headers).not.toHaveProperty('X-CSRF-Protection');
  });

  it('PATCH /api/profile: only the given fields, with JSON and the CSRF header', async () => {
    const fetchMock = vi.fn(async () => json(200, { timezone: 'UTC', availableWeekdays: [1, 3] }));
    vi.stubGlobal('fetch', fetchMock);
    await expect(updateProfile({ availableWeekdays: [1, 3] })).resolves.toEqual({ timezone: 'UTC', availableWeekdays: [1, 3] });
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('/api/profile');
    expect(init).toMatchObject({ method: 'PATCH', credentials: 'same-origin' });
    expect(init.headers).toMatchObject({ 'X-CSRF-Protection': '1', 'Content-Type': 'application/json' });
    expect(JSON.parse(init.body as string)).toEqual({ availableWeekdays: [1, 3] });
  });

  it('a malformed 200 is an invalid response, not a profile', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => json(200, { timezone: 'UTC' })));
    await expect(updateProfile({ timezone: 'UTC' })).rejects.toMatchObject({ kind: 'invalid-response' });
  });

  it('a 409 AVAILABILITY_LOCKED keeps its code', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => json(409, { error: { code: 'AVAILABILITY_LOCKED', message: 'x', requestId: 'r' } })));
    const error = await updateProfile({ availableWeekdays: [1, 3] }).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ kind: 'http', status: 409, code: 'AVAILABILITY_LOCKED' });
  });
});
