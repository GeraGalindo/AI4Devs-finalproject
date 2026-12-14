import { ApiError } from '../../shared/api/client';
import { getMe, login, logout, parsePublicUser, parseUserResponse } from './api';

const user = { id: '7c6f1c2e-6d3b-4f0a-9b1e-2d3c4b5a6f70', email: 'ana@example.com', timezone: 'Europe/Madrid', availableWeekdays: null };

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('auth api', () => {
  it('parses a public user, with null or configured weekdays', () => {
    expect(parsePublicUser(user)).toEqual(user);
    expect(parsePublicUser({ ...user, availableWeekdays: [1, 3, 5] })).toEqual({ ...user, availableWeekdays: [1, 3, 5] });
  });

  it('keeps only the public fields', () => {
    expect(parsePublicUser({ ...user, passwordHash: 'x', tokenVersion: 0 })).toEqual(user);
  });

  it.each([
    ['no user', undefined],
    ['a missing field', { id: user.id, email: user.email, timezone: user.timezone }],
    ['a wrong type', { ...user, email: 1 }],
    ['non-integer weekdays', { ...user, availableWeekdays: ['mon'] }],
    ['an array', [user]],
  ])('rejects %s', (_label, value) => {
    expect(() => parseUserResponse({ user: value })).toThrow(TypeError);
  });

  it('getMe calls GET /api/auth/me and returns the user', async () => {
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ user }), { status: 200, headers: { 'Content-Type': 'application/json' } }));
    vi.stubGlobal('fetch', fetchMock);
    expect(await getMe()).toEqual(user);
    expect(fetchMock).toHaveBeenCalledWith('/api/auth/me', expect.objectContaining({ method: 'GET', credentials: 'same-origin' }));
  });

  it('getMe turns an invalid body into invalid-response', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ user: {} }), { status: 200, headers: { 'Content-Type': 'application/json' } })));
    await expect(getMe()).rejects.toMatchObject({ kind: 'invalid-response' });
    await expect(getMe()).rejects.toBeInstanceOf(ApiError);
  });

  it('login calls POST /api/auth/login with the credentials, JSON and CSRF, and returns the user', async () => {
    const fetchMock = vi.fn(async (_url: string, _init?: RequestInit) => new Response(JSON.stringify({ user }), { status: 200, headers: { 'Content-Type': 'application/json' } }));
    vi.stubGlobal('fetch', fetchMock);
    expect(await login({ email: 'Ana@Example.com', password: 'secret' })).toEqual(user);
    const [url, init] = fetchMock.mock.calls[0] ?? [];
    expect(url).toBe('/api/auth/login');
    expect(init).toMatchObject({ method: 'POST', credentials: 'same-origin', body: JSON.stringify({ email: 'Ana@Example.com', password: 'secret' }) });
    expect(init?.headers).toMatchObject({ 'X-CSRF-Protection': '1', 'Content-Type': 'application/json' });
  });

  it('login keeps 401 INVALID_CREDENTIALS as an http error with its code, without the server text', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password.', requestId: 'r' } }), { status: 401, headers: { 'Content-Type': 'application/json' } })));
    const error = await login({ email: 'a@b.co', password: 'x' }).catch((err: unknown) => err);
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ kind: 'http', status: 401, code: 'INVALID_CREDENTIALS' });
    expect(JSON.stringify(error)).not.toContain('Invalid email or password.');
  });

  it('logout calls POST /api/auth/logout with CSRF, without a body or Content-Type, and accepts 204', async () => {
    const fetchMock = vi.fn(async (_url: string, _init?: RequestInit) => new Response(null, { status: 204 }));
    vi.stubGlobal('fetch', fetchMock);
    await expect(logout()).resolves.toBeUndefined();
    const [url, init] = fetchMock.mock.calls[0] ?? [];
    expect(url).toBe('/api/auth/logout');
    expect(init).toMatchObject({ method: 'POST', credentials: 'same-origin' });
    expect(init?.body).toBeUndefined();
    expect(init?.headers).toMatchObject({ 'X-CSRF-Protection': '1' });
    expect(init?.headers).not.toHaveProperty('Content-Type');
  });

  it('logout treats an unexpected body as an invalid response (its outcome is unknown)', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('<html>proxy</html>', { status: 200, headers: { 'Content-Type': 'text/html' } })));
    await expect(logout()).rejects.toMatchObject({ kind: 'invalid-response' });
  });
});
