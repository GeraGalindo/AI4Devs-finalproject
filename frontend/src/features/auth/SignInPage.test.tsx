import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import { I18nProvider } from '../../i18n/I18nProvider';
import { SessionContext, type Session } from './session';
import { SignInPage } from './SignInPage';
import type { PublicUser } from './types';

const user: PublicUser = { id: 'u-1', email: 'ana@example.com', timezone: 'America/Bogota', availableWeekdays: [1, 3, 5] };
const PASSWORD = 'correct horse battery';
const TECHNICAL = 'Technical backend text that must never be shown';
const GENERIC = 'Incorrect email or password.';

type Reply = Response | Error | (() => Promise<Response>);

function json(status: number, body: unknown, headers: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...headers } });
}
const apiError = (status: number, code: string, extra: Record<string, unknown> = {}, headers: Record<string, string> = {}) =>
  json(status, { error: { code, message: TECHNICAL, requestId: 'r-1', ...extra } }, headers);

/** `fetch` simulado por ruta: cada llamada consume la siguiente respuesta de su lista. */
function stubApi(routes: { login?: Reply[]; me?: Reply[] }) {
  const queues = { login: [...(routes.login ?? [])], me: [...(routes.me ?? [])] };
  const fetchMock = vi.fn(async (url: string, _init?: RequestInit) => {
    const queue = url === '/api/auth/login' ? queues.login : url === '/api/auth/me' ? queues.me : undefined;
    const next = queue?.shift();
    if (!next) throw new Error(`unexpected fetch ${url}`);
    if (next instanceof Error) throw next;
    return typeof next === 'function' ? next() : next;
  });
  vi.stubGlobal('fetch', fetchMock);
  const calls = (url: string) => fetchMock.mock.calls.filter((call) => call[0] === url);
  return { fetchMock, calls };
}

function renderPage() {
  const session: Session = { state: { status: 'unauthenticated' }, restore: vi.fn(), signedIn: vi.fn(), signedOut: vi.fn() };
  render(
    <I18nProvider>
      <SessionContext.Provider value={session}>
        <MemoryRouter initialEntries={['/signin']}>
          <Routes>
            <Route path="/signin" element={<SignInPage />} />
            <Route path="/signup" element={<p>signup</p>} />
            <Route path="/" element={<p>home</p>} />
          </Routes>
        </MemoryRouter>
      </SessionContext.Provider>
    </I18nProvider>,
  );
  return session;
}

const email = () => screen.getByLabelText('Email');
const password = () => screen.getByLabelText('Password');
const submit = () => screen.getByRole('button', { name: 'Sign in' });

async function fill(u: ReturnType<typeof userEvent.setup>, values: { email?: string; password?: string } = {}) {
  await u.type(email(), values.email ?? 'Ana@Example.com');
  await u.type(password(), values.password ?? PASSWORD);
}

function bodyOf(call: unknown[]) {
  return JSON.parse(String((call[1] as RequestInit).body)) as Record<string, unknown>;
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('SignInPage: form (S-02)', () => {
  it('shows labelled fields with the autocomplete of a sign-in form, the submit button and a link to Sign up', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
    expect(email()).toHaveAttribute('type', 'email');
    expect(email()).toHaveAttribute('autocomplete', 'username');
    expect(password()).toHaveAttribute('type', 'password');
    expect(password()).toHaveAttribute('autocomplete', 'current-password');
    expect(submit()).toHaveAttribute('type', 'submit');
    expect(screen.getByRole('link', { name: 'Create an account' })).toHaveAttribute('href', '/signup');
  });

  it('signs in with the typed email and password (POST /api/auth/login with CSRF), then signs in the session and goes to /', async () => {
    const u = userEvent.setup();
    const { calls } = stubApi({ login: [json(200, { user })] });
    const session = renderPage();
    await fill(u);
    await u.click(submit());

    expect(await screen.findByText('home')).toBeInTheDocument();
    expect(session.signedIn).toHaveBeenCalledWith(user);
    const [call] = calls('/api/auth/login');
    expect(call?.[1]).toMatchObject({ method: 'POST', credentials: 'same-origin' });
    expect((call?.[1] as RequestInit).headers).toMatchObject({ 'X-CSRF-Protection': '1', 'Content-Type': 'application/json' });
    expect(bodyOf(call as unknown[])).toEqual({ email: 'Ana@Example.com', password: PASSWORD });
    expect(calls('/api/auth/me')).toHaveLength(0);
  });

  it('validates locally, shows the errors next to the fields with a summary and focuses the first one', async () => {
    const u = userEvent.setup();
    const { fetchMock } = stubApi({});
    renderPage();
    await u.type(email(), 'not-an-email');
    await u.click(submit());

    expect(await screen.findByRole('alert')).toHaveTextContent('Check the highlighted fields.');
    expect(email()).toHaveAttribute('aria-invalid', 'true');
    expect(email()).toHaveAccessibleDescription('Enter a valid email address, such as name@example.com.');
    expect(password()).toHaveAccessibleDescription('Enter your password.');
    expect(email()).toHaveFocus();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('does not apply the sign-up minimum: a short password is sent and gets the generic message', async () => {
    const u = userEvent.setup();
    const { calls } = stubApi({ login: [apiError(401, 'INVALID_CREDENTIALS')] });
    renderPage();
    await fill(u, { password: 'short' });
    await u.click(submit());
    expect(await screen.findByRole('alert')).toHaveTextContent(GENERIC);
    expect(calls('/api/auth/login')).toHaveLength(1);
  });

  it('rejects a password over 128 characters locally', async () => {
    const u = userEvent.setup();
    const { fetchMock } = stubApi({});
    renderPage();
    await u.type(email(), 'ana@example.com');
    await u.click(password());
    await u.paste('a'.repeat(129));
    await u.click(submit());
    expect(await screen.findByRole('alert')).toHaveTextContent('Check the highlighted fields.');
    expect(password()).toHaveAccessibleDescription('Use 128 characters or fewer.');
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe('SignInPage: duplicate submissions', () => {
  it('sends a single request on double click, repeated Enter and clicks while it is pending', async () => {
    const u = userEvent.setup();
    let release!: () => void;
    const pending = new Promise<void>((resolve) => {
      release = resolve;
    });
    const { calls } = stubApi({
      login: [
        async () => {
          await pending;
          return json(200, { user });
        },
      ],
    });
    renderPage();
    await fill(u);
    await u.dblClick(submit());
    await u.type(password(), '{Enter}{Enter}');
    await u.click(submit());
    expect(submit()).toHaveAttribute('aria-busy', 'true');
    expect(calls('/api/auth/login')).toHaveLength(1);

    await act(async () => release());
    expect(await screen.findByText('home')).toBeInTheDocument();
    expect(calls('/api/auth/login')).toHaveLength(1);
  });
});

describe('SignInPage: API errors (never the server text)', () => {
  it.each([
    ['an email without an account', 'nobody@example.com'],
    ['a wrong password', 'ana@example.com'],
  ])('401 INVALID_CREDENTIALS for %s: the same generic message, with no field marked (HU-05, criterion 2)', async (_case, typed) => {
    const u = userEvent.setup();
    stubApi({ login: [apiError(401, 'INVALID_CREDENTIALS')] });
    const session = renderPage();
    await fill(u, { email: typed });
    await u.click(submit());
    expect((await screen.findByRole('alert')).textContent).toBe(GENERIC);
    expect(email()).not.toHaveAttribute('aria-invalid', 'true');
    expect(password()).not.toHaveAttribute('aria-invalid', 'true');
    expect(session.signedIn).not.toHaveBeenCalled();
    expect(session.signedOut).not.toHaveBeenCalled();
    expect(document.body).not.toHaveTextContent(TECHNICAL);
  });

  it('401 INVALID_CREDENTIALS does not query the session: it is not an expiry', async () => {
    const u = userEvent.setup();
    const { calls } = stubApi({ login: [apiError(401, 'INVALID_CREDENTIALS')] });
    renderPage();
    await fill(u);
    await u.click(submit());
    await screen.findByRole('alert');
    expect(calls('/api/auth/me')).toHaveLength(0);
    expect(email()).toHaveValue('Ana@Example.com');
  });

  it('400 VALIDATION_ERROR: marks the invalid fields with frontend messages and focuses the first one', async () => {
    const u = userEvent.setup();
    stubApi({
      login: [apiError(400, 'VALIDATION_ERROR', { details: { fields: [{ path: 'body.email', message: TECHNICAL }] } })],
    });
    renderPage();
    await fill(u);
    await u.click(submit());
    expect(await screen.findByRole('alert')).toHaveTextContent('Check the highlighted fields.');
    expect(email()).toHaveAccessibleDescription('Enter a valid email address, such as name@example.com.');
    expect(email()).toHaveFocus();
    expect(document.body).not.toHaveTextContent(TECHNICAL);
  });

  it.each([
    [3600, 'Too many attempts. Try again in 60 minutes.'],
    [61, 'Too many attempts. Try again in 2 minutes.'],
    [30, 'Too many attempts. Try again in 1 minute.'],
  ])('429 with Retry-After %i s: minutes rounded up', async (seconds, message) => {
    const u = userEvent.setup();
    stubApi({ login: [apiError(429, 'RATE_LIMITED', {}, { 'Retry-After': String(seconds) })] });
    renderPage();
    await fill(u);
    await u.click(submit());
    expect(await screen.findByRole('alert')).toHaveTextContent(message);
  });

  it('429 without Retry-After: the translated code', async () => {
    const u = userEvent.setup();
    stubApi({ login: [apiError(429, 'RATE_LIMITED')] });
    renderPage();
    await fill(u);
    await u.click(submit());
    expect(await screen.findByRole('alert')).toHaveTextContent('Too many attempts. Please wait and try again later.');
  });

  it.each([
    [403, 'CSRF_REJECTED', 'The request was blocked for security reasons. Reload the page and try again.'],
    [415, 'UNSUPPORTED_MEDIA_TYPE', 'The request could not be processed. Please try again.'],
    [500, 'INTERNAL_ERROR', 'Something went wrong on our side. Please try again.'],
    [503, 'TEMPORARILY_UNAVAILABLE', 'The service is temporarily unavailable. Please try again.'],
    [500, 'SOMETHING_NEW', 'Something went wrong. Please try again.'],
  ])('%i %s: translated by code, and the button stays available to try again by hand', async (status, code, message) => {
    const u = userEvent.setup();
    const { calls } = stubApi({ login: [apiError(status, code), json(200, { user })] });
    renderPage();
    await fill(u);
    await u.click(submit());
    expect(await screen.findByRole('alert')).toHaveTextContent(message);
    expect(document.body).not.toHaveTextContent(TECHNICAL);
    expect(calls('/api/auth/login')).toHaveLength(1);
    await u.click(submit());
    expect(await screen.findByText('home')).toBeInTheDocument();
    expect(calls('/api/auth/login')).toHaveLength(2);
  });
});

describe('SignInPage: recovery after a network error or an invalid response', () => {
  it.each([
    ['a network error', new TypeError('Failed to fetch')],
    ['an invalid response', new Response('<html>gateway</html>', { status: 502, headers: { 'Content-Type': 'text/html' } })],
  ])('after %s, GET /me 200 signs in and goes to /, without repeating the sign-in', async (_label, failure) => {
    const u = userEvent.setup();
    const { calls } = stubApi({ login: [failure], me: [json(200, { user })] });
    const session = renderPage();
    await fill(u);
    await u.click(submit());

    expect(await screen.findByText('home')).toBeInTheDocument();
    expect(session.signedIn).toHaveBeenCalledWith(user);
    expect(calls('/api/auth/login')).toHaveLength(1);
    expect(calls('/api/auth/me')).toHaveLength(1);
  });

  it('GET /me 401 UNAUTHENTICATED: keeps the form and says the sign-in did not happen', async () => {
    const u = userEvent.setup();
    const { calls } = stubApi({ login: [new TypeError('Failed to fetch')], me: [apiError(401, 'UNAUTHENTICATED')] });
    const session = renderPage();
    await fill(u);
    await u.click(submit());

    expect(await screen.findByRole('alert')).toHaveTextContent('We could not sign you in. Check your connection and try again.');
    expect(email()).toHaveValue('Ana@Example.com');
    expect(session.signedIn).not.toHaveBeenCalled();
    expect(calls('/api/auth/login')).toHaveLength(1);
  });

  it('GET /me fails too: the result is uncertain and "Check again" only repeats GET /me', async () => {
    const u = userEvent.setup();
    const { calls } = stubApi({
      login: [new TypeError('Failed to fetch')],
      me: [new TypeError('Failed to fetch'), apiError(503, 'TEMPORARILY_UNAVAILABLE'), json(200, { user })],
    });
    const session = renderPage();
    await fill(u);
    await u.click(submit());

    expect(await screen.findByRole('alert')).toHaveTextContent('We could not confirm whether you are signed in.');
    await u.click(screen.getByRole('button', { name: 'Check again' }));
    await waitFor(() => expect(calls('/api/auth/me')).toHaveLength(2));
    expect(await screen.findByRole('button', { name: 'Check again' })).toBeInTheDocument();

    await u.click(screen.getByRole('button', { name: 'Check again' }));
    expect(await screen.findByText('home')).toBeInTheDocument();
    expect(session.signedIn).toHaveBeenCalledWith(user);
    expect(calls('/api/auth/login')).toHaveLength(1);
    expect(calls('/api/auth/me')).toHaveLength(3);
  });
});
