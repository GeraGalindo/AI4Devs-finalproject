import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation, useNavigate } from 'react-router';
import { AppRoutes } from '../../app/AppRoutes';
import { I18nProvider } from '../../i18n/I18nProvider';

/**
 * *Sign out* en S-05 (DEV-007; HU-05, criterio 3) con las rutas, el `SessionProvider` y el cliente
 * HTTP reales, y `fetch` simulado. Los `204`, `401`, `403`, `503` y fallos de red son *mocks* del
 * contrato (sección 4); la revocación real de la cookie la comprueba el E2E.
 */
const user = { id: 'u-1', email: 'ana@example.com', timezone: 'Europe/Madrid', availableWeekdays: [1, 3, 5] };
const saved = { timezone: 'Europe/Madrid', availableWeekdays: [1, 3, 5] };

type Reply = () => Response | Promise<Response>;

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}
const ok = (body: unknown): Reply => () => json(200, body);
const noContent: Reply = () => new Response(null, { status: 204 });
const apiError =
  (status: number, code: string): Reply =>
  () =>
    json(status, { error: { code, message: 'technical text', requestId: 'r' } });
const networkError: Reply = () => Promise.reject(new TypeError('Failed to fetch'));

function deferred() {
  let resolve!: (response: Response) => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise<Response>((res, rej) => ((resolve = res), (reject = rej)));
  return { reply: (() => promise) as Reply, resolve, reject };
}

interface Call {
  method: string;
  url: string;
  headers: Record<string, string>;
  body: BodyInit | null | undefined;
}

/** `fetch` simulado con una cola por `MÉTODO url`; una petición sin respuesta preparada queda registrada. */
function stubApi(queues: Record<string, Reply[]>) {
  const calls: Call[] = [];
  const unexpected: string[] = [];
  const fetchMock = vi.fn(async (url: string, init: RequestInit = {}) => {
    const method = init.method ?? 'GET';
    calls.push({ method, url, headers: { ...(init.headers as Record<string, string>) }, body: init.body });
    const next = queues[`${method} ${url}`]?.shift();
    if (!next) {
      unexpected.push(`${method} ${url}`);
      throw new Error(`unexpected fetch ${method} ${url}`);
    }
    return next();
  });
  vi.stubGlobal('fetch', fetchMock);
  const of = (method: string, url: string) => calls.filter((c) => c.method === method && c.url === url);
  return {
    unexpected,
    logouts: () => of('POST', '/api/auth/logout'),
    mes: () => of('GET', '/api/auth/me'),
    patches: () => of('PATCH', '/api/profile'),
    logins: () => of('POST', '/api/auth/login'),
  };
}

function Location() {
  return <output data-testid="location">{useLocation().pathname}</output>;
}

/** El botón "atrás" del navegador, dentro del router de memoria. */
function Back() {
  const navigate = useNavigate();
  return (
    <button type="button" onClick={() => navigate(-1)}>
      back
    </button>
  );
}

/** `/` y después `/profile` en el historial, como al llegar a *Profile* desde *Today*. */
function renderProfile() {
  return render(
    <I18nProvider>
      <MemoryRouter initialEntries={['/', '/profile']} initialIndex={1}>
        <AppRoutes />
        <Location />
        <Back />
      </MemoryRouter>
    </I18nProvider>,
  );
}

const signOut = () => screen.getByRole('button', { name: 'Sign out' });
const save = () => screen.getByRole('button', { name: 'Save changes' });
const location = () => screen.getByTestId('location');

async function ready() {
  await screen.findByRole('heading', { name: 'Profile' });
}

async function expectSignedOut() {
  expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
  expect(location()).toHaveTextContent('/signin');
  expect(screen.queryByRole('heading', { name: 'Profile' })).not.toBeInTheDocument();
  expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
  expect(screen.queryByRole('navigation', { name: 'Main navigation' })).not.toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Sign out' })).not.toBeInTheDocument();
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('SignOutSection (S-05; HU-05, criterion 3)', () => {
  it('signs out with POST /api/auth/logout (CSRF, no body), then leads to Sign in without another GET /me', async () => {
    const u = userEvent.setup();
    const api = stubApi({ 'GET /api/auth/me': [ok({ user })], 'GET /api/profile': [ok(saved)], 'POST /api/auth/logout': [noContent] });
    renderProfile();
    await ready();
    await u.click(signOut());

    await expectSignedOut();
    const [call] = api.logouts();
    expect(api.logouts()).toHaveLength(1);
    expect(call?.headers).toMatchObject({ 'X-CSRF-Protection': '1' });
    expect(call?.headers).not.toHaveProperty('Content-Type');
    expect(call?.body).toBeUndefined();
    expect(api.mes()).toHaveLength(1);
    expect(api.unexpected).toEqual([]);
  });

  it('after signing out, going back does not show protected content again', async () => {
    const u = userEvent.setup();
    const api = stubApi({ 'GET /api/auth/me': [ok({ user })], 'GET /api/profile': [ok(saved)], 'POST /api/auth/logout': [noContent] });
    renderProfile();
    await ready();
    await u.click(signOut());
    await expectSignedOut();

    await u.click(screen.getByRole('button', { name: 'back' }));
    await expectSignedOut();
    expect(screen.queryByTestId('signed-in-as')).not.toBeInTheDocument();
    expect(api.mes()).toHaveLength(1);
    expect(api.unexpected).toEqual([]);
  });

  it('is available even when the profile could not be loaded', async () => {
    const u = userEvent.setup();
    stubApi({
      'GET /api/auth/me': [ok({ user })],
      'GET /api/profile': [apiError(503, 'TEMPORARILY_UNAVAILABLE')],
      'POST /api/auth/logout': [noContent],
    });
    renderProfile();
    expect(await screen.findByRole('button', { name: 'Try again' })).toBeInTheDocument();
    await u.click(signOut());
    await expectSignedOut();
  });

  it('sends a single logout on double click and clicks while it is pending, and blocks Save meanwhile', async () => {
    const u = userEvent.setup();
    const pending = deferred();
    const api = stubApi({ 'GET /api/auth/me': [ok({ user })], 'GET /api/profile': [ok(saved)], 'POST /api/auth/logout': [pending.reply] });
    renderProfile();
    await ready();
    await u.dblClick(signOut());
    await u.click(signOut());
    expect(signOut()).toHaveAttribute('aria-busy', 'true');
    expect(save()).toBeDisabled();
    expect(api.logouts()).toHaveLength(1);

    await act(async () => pending.resolve(new Response(null, { status: 204 })));
    await expectSignedOut();
    expect(api.logouts()).toHaveLength(1);
  });

  it('two clicks in the same task, before React renders the pending state, still send a single logout', async () => {
    const pending = deferred();
    const api = stubApi({ 'GET /api/auth/me': [ok({ user })], 'GET /api/profile': [ok(saved)], 'POST /api/auth/logout': [pending.reply] });
    renderProfile();
    await ready();
    const button = signOut();
    act(() => {
      fireEvent.click(button);
      fireEvent.click(button);
    });
    expect(api.logouts()).toHaveLength(1);
    await act(async () => pending.resolve(new Response(null, { status: 204 })));
    await expectSignedOut();
    expect(api.logouts()).toHaveLength(1);
  });

  it('a 401 UNAUTHENTICATED on logout means there is no session any more: Sign in', async () => {
    const u = userEvent.setup();
    const api = stubApi({
      'GET /api/auth/me': [ok({ user })],
      'GET /api/profile': [ok(saved)],
      'POST /api/auth/logout': [apiError(401, 'UNAUTHENTICATED')],
    });
    renderProfile();
    await ready();
    await u.click(signOut());
    await expectSignedOut();
    expect(api.mes()).toHaveLength(1);
  });

  it('403 CSRF_REJECTED: the session stays, the translated message is shown, nothing is repeated and Save stays available', async () => {
    const u = userEvent.setup();
    const api = stubApi({
      'GET /api/auth/me': [ok({ user })],
      'GET /api/profile': [ok(saved)],
      'POST /api/auth/logout': [apiError(403, 'CSRF_REJECTED')],
    });
    renderProfile();
    await ready();
    await u.click(signOut());
    expect(await screen.findByRole('alert')).toHaveTextContent('The request was blocked for security reasons. Reload the page and try again.');
    expect(screen.getByRole('heading', { name: 'Profile' })).toBeInTheDocument();
    expect(location()).toHaveTextContent('/profile');
    expect(save()).toBeEnabled();
    expect(screen.queryByText('technical text')).not.toBeInTheDocument();
    expect(api.logouts()).toHaveLength(1);
    expect(api.mes()).toHaveLength(1);
  });
});

describe('SignOutSection: unknown outcome (PO decision, Prompt 62)', () => {
  it.each([
    ['a network error', networkError],
    ['503 TEMPORARILY_UNAVAILABLE', apiError(503, 'TEMPORARILY_UNAVAILABLE')],
    ['an invalid response', () => new Response('<html>gateway</html>', { status: 502, headers: { 'Content-Type': 'text/html' } })],
  ])('after %s, GET /me 401 confirms the session is closed: Sign in, without repeating logout', async (_label, failure) => {
    const u = userEvent.setup();
    const api = stubApi({
      'GET /api/auth/me': [ok({ user }), apiError(401, 'UNAUTHENTICATED')],
      'GET /api/profile': [ok(saved)],
      'POST /api/auth/logout': [failure],
    });
    renderProfile();
    await ready();
    await u.click(signOut());
    await expectSignedOut();
    expect(api.logouts()).toHaveLength(1);
    expect(api.mes()).toHaveLength(2);
  });

  it('GET /me 200: still signed in, says so, Save stays available and Sign out can be pressed again by hand', async () => {
    const u = userEvent.setup();
    const api = stubApi({
      'GET /api/auth/me': [ok({ user }), ok({ user })],
      'GET /api/profile': [ok(saved)],
      'POST /api/auth/logout': [networkError, noContent],
    });
    renderProfile();
    await ready();
    await u.click(signOut());
    expect(await screen.findByRole('alert')).toHaveTextContent('We could not sign you out. Try again.');
    expect(screen.getByRole('heading', { name: 'Profile' })).toBeInTheDocument();
    expect(save()).toBeEnabled();
    expect(api.logouts()).toHaveLength(1);

    await u.click(signOut());
    await expectSignedOut();
    expect(api.logouts()).toHaveLength(2);
    expect(api.mes()).toHaveLength(2);
  });

  it('GET /me fails too: the outcome stays uncertain and visible, Save is blocked, and nothing is repeated automatically', async () => {
    const u = userEvent.setup();
    const api = stubApi({
      'GET /api/auth/me': [ok({ user }), networkError],
      'GET /api/profile': [ok(saved)],
      'POST /api/auth/logout': [networkError, noContent],
    });
    renderProfile();
    await ready();
    await u.click(signOut());
    expect(await screen.findByRole('alert')).toHaveTextContent('We could not confirm that you were signed out. Try again.');
    expect(save()).toBeDisabled();
    expect(location()).toHaveTextContent('/profile');
    expect(api.logouts()).toHaveLength(1);
    expect(api.mes()).toHaveLength(2);

    await u.click(signOut());
    await expectSignedOut();
    expect(api.logouts()).toHaveLength(2);
    expect(api.unexpected).toEqual([]);
  });
});

describe('SignOutSection: races', () => {
  it('a logout that answers after a newer sign-in does not close the newer session', async () => {
    const u = userEvent.setup();
    const slowLogout = deferred();
    const api = stubApi({
      'GET /api/auth/me': [ok({ user })],
      // La primera lectura falla (503) y el reintento manual responde 401: la sesión caduca durante el uso.
      'GET /api/profile': [apiError(503, 'TEMPORARILY_UNAVAILABLE'), apiError(401, 'UNAUTHENTICATED')],
      'POST /api/auth/logout': [slowLogout.reply],
      'POST /api/auth/login': [ok({ user: { ...user, email: 'bea@example.com' } })],
    });
    renderProfile();
    await screen.findByRole('button', { name: 'Try again' });
    // Sign out queda pendiente mientras la sesión caduca, se vuelve a iniciar y se llega a /.
    await u.click(signOut());
    expect(api.logouts()).toHaveLength(1);
    await u.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
    await u.type(screen.getByLabelText('Email'), 'bea@example.com');
    await u.type(screen.getByLabelText('Password'), 'correct horse battery');
    await u.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(await screen.findByTestId('signed-in-as')).toHaveTextContent('bea@example.com');

    await act(async () => slowLogout.resolve(new Response(null, { status: 204 })));
    expect(screen.getByTestId('signed-in-as')).toHaveTextContent('bea@example.com');
    expect(location()).toHaveTextContent('/');
    expect(api.logins()).toHaveLength(1);
    expect(api.mes()).toHaveLength(1);
  });

  it('two 401 UNAUTHENTICATED answers (logout and a protected read) produce a single transition to Sign in', async () => {
    const u = userEvent.setup();
    const slowLogout = deferred();
    const api = stubApi({
      'GET /api/auth/me': [ok({ user })],
      'GET /api/profile': [apiError(503, 'TEMPORARILY_UNAVAILABLE'), apiError(401, 'UNAUTHENTICATED')],
      'POST /api/auth/logout': [slowLogout.reply],
    });
    renderProfile();
    await screen.findByRole('button', { name: 'Try again' });
    await u.click(signOut());
    await u.click(screen.getByRole('button', { name: 'Try again' }));
    await expectSignedOut();
    await act(async () => slowLogout.resolve(json(401, { error: { code: 'UNAUTHENTICATED', message: 'x', requestId: 'r' } })));
    await expectSignedOut();
    expect(api.mes()).toHaveLength(1);
    expect(api.unexpected).toEqual([]);
  });
});

/** Las pestañas de la navegación principal: *Profile* → *Today* → *Profile* desmonta la pantalla. */
async function goTo(u: ReturnType<typeof userEvent.setup>, tab: 'Today' | 'Profile') {
  await u.click(within(screen.getByRole('navigation', { name: 'Main navigation' })).getByRole('link', { name: tab }));
  if (tab === 'Profile') await ready();
  else await screen.findByTestId('signed-in-as');
}

/** Un cambio en el borrador para que *Save* esté disponible si nada lo bloquea. */
async function editDraft(u: ReturnType<typeof userEvent.setup>) {
  await u.click(screen.getByRole('checkbox', { name: 'Sunday' }));
  expect(save()).toBeEnabled();
}

const unauthenticated = () => json(401, { error: { code: 'UNAUTHENTICATED', message: 'technical text', requestId: 'r' } });

describe('SignOutSection: the sign-out survives navigation (D-20, D-22)', () => {
  it('pending logout: after Profile → Today → Profile, Save stays locked, the button stays busy and a click sends no second logout; the 204 signs out even from Today', async () => {
    const u = userEvent.setup();
    const pending = deferred();
    const api = stubApi({ 'GET /api/auth/me': [ok({ user })], 'GET /api/profile': [ok(saved), ok(saved)], 'POST /api/auth/logout': [pending.reply] });
    renderProfile();
    await ready();
    await editDraft(u);
    await u.click(signOut());
    await goTo(u, 'Today');
    await goTo(u, 'Profile');
    await u.click(screen.getByRole('checkbox', { name: 'Sunday' }));
    expect(save()).toBeDisabled();
    expect(signOut()).toHaveAttribute('aria-busy', 'true');
    await u.click(signOut());
    fireEvent.click(signOut());
    expect(api.logouts()).toHaveLength(1);

    await goTo(u, 'Today');
    await act(async () => pending.resolve(new Response(null, { status: 204 })));
    await expectSignedOut();
    expect(api.logouts()).toHaveLength(1);
    expect(api.mes()).toHaveLength(1);
    expect(api.unexpected).toEqual([]);
  });

  it('unresolved outcome (/me failed): after Profile → Today → Profile the notice and the Save lock remain; a manual retry sends exactly one more logout and signs out', async () => {
    const u = userEvent.setup();
    const api = stubApi({
      'GET /api/auth/me': [ok({ user }), networkError],
      'GET /api/profile': [ok(saved), ok(saved)],
      'POST /api/auth/logout': [networkError, noContent],
    });
    renderProfile();
    await ready();
    await u.click(signOut());
    expect(await screen.findByRole('alert')).toHaveTextContent('We could not confirm that you were signed out. Try again.');
    await goTo(u, 'Today');
    await goTo(u, 'Profile');
    expect(screen.getByRole('alert')).toHaveTextContent('We could not confirm that you were signed out. Try again.');
    await u.click(screen.getByRole('checkbox', { name: 'Sunday' }));
    expect(save()).toBeDisabled();
    expect(signOut()).not.toHaveAttribute('aria-busy', 'true');
    expect(api.logouts()).toHaveLength(1);
    expect(api.mes()).toHaveLength(2);

    await u.click(signOut());
    await expectSignedOut();
    expect(api.logouts()).toHaveLength(2);
    expect(api.mes()).toHaveLength(2);
    expect(api.unexpected).toEqual([]);
  });

  it.each([
    ['200: the session is still active', 'active'],
    ['401: there is no session', 'absent'],
  ] as const)('pending /me reconciliation, then Profile → Today → Profile: still locked and busy, no extra request; /me %s', async (_name, outcome) => {
    const u = userEvent.setup();
    const me = deferred();
    const api = stubApi({
      'GET /api/auth/me': [ok({ user }), me.reply],
      'GET /api/profile': [ok(saved), ok(saved)],
      'POST /api/auth/logout': [apiError(503, 'TEMPORARILY_UNAVAILABLE')],
    });
    renderProfile();
    await ready();
    await u.click(signOut());
    await vi.waitFor(() => expect(api.mes()).toHaveLength(2));
    await goTo(u, 'Today');
    await goTo(u, 'Profile');
    await u.click(screen.getByRole('checkbox', { name: 'Sunday' }));
    expect(save()).toBeDisabled();
    expect(signOut()).toHaveAttribute('aria-busy', 'true');
    await u.click(signOut());
    expect(api.logouts()).toHaveLength(1);
    expect(api.mes()).toHaveLength(2);

    if (outcome === 'active') {
      await act(async () => me.resolve(json(200, { user })));
      expect(await screen.findByRole('alert')).toHaveTextContent('We could not sign you out. Try again.');
      expect(location()).toHaveTextContent('/profile');
      expect(save()).toBeEnabled();
      expect(screen.getByRole('checkbox', { name: 'Sunday' })).toBeChecked();
      expect(signOut()).not.toHaveAttribute('aria-busy', 'true');
    } else {
      await act(async () => me.resolve(unauthenticated()));
      await expectSignedOut();
    }
    expect(api.logouts()).toHaveLength(1);
    expect(api.mes()).toHaveLength(2);
    expect(api.unexpected).toEqual([]);
  });

  it('/me 200 while the profile stays mounted: Save is released and the draft is kept, with no automatic logout', async () => {
    const u = userEvent.setup();
    const me = deferred();
    const api = stubApi({ 'GET /api/auth/me': [ok({ user }), me.reply], 'GET /api/profile': [ok(saved)], 'POST /api/auth/logout': [networkError] });
    renderProfile();
    await ready();
    await editDraft(u);
    await u.click(signOut());
    await vi.waitFor(() => expect(api.mes()).toHaveLength(2));
    expect(save()).toBeDisabled();
    await act(async () => me.resolve(json(200, { user })));
    expect(await screen.findByRole('alert')).toHaveTextContent('We could not sign you out. Try again.');
    expect(save()).toBeEnabled();
    expect(screen.getByRole('checkbox', { name: 'Sunday' })).toBeChecked();
    expect(api.logouts()).toHaveLength(1);
    expect(api.unexpected).toEqual([]);
  });
});

describe('SignOutSection: session epochs (D-22)', () => {
  it('a new session starts without the previous uncertainty, and an old logout that answers late neither touches the new session nor releases its pending sign-out', async () => {
    const u = userEvent.setup();
    const oldLogout = deferred();
    const newLogout = deferred();
    const api = stubApi({
      'GET /api/auth/me': [ok({ user })],
      // La segunda lectura del perfil (al volver) responde 401: la sesión caduca durante el uso.
      'GET /api/profile': [ok(saved), unauthenticated, ok(saved)],
      'POST /api/auth/logout': [oldLogout.reply, newLogout.reply],
      'POST /api/auth/login': [ok({ user: { ...user, email: 'bea@example.com' } })],
    });
    renderProfile();
    await ready();
    await u.click(signOut());
    await goTo(u, 'Today');
    await u.click(within(screen.getByRole('navigation', { name: 'Main navigation' })).getByRole('link', { name: 'Profile' }));
    expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
    await u.type(screen.getByLabelText('Email'), 'bea@example.com');
    await u.type(screen.getByLabelText('Password'), 'correct horse battery');
    await u.click(screen.getByRole('button', { name: 'Sign in' }));
    await screen.findByTestId('signed-in-as');
    await goTo(u, 'Profile');
    // Época nueva: nada del cierre anterior (ni ocupado, ni aviso, ni bloqueo).
    expect(signOut()).not.toHaveAttribute('aria-busy', 'true');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    await editDraft(u);

    await u.click(signOut());
    expect(api.logouts()).toHaveLength(2);
    await act(async () => oldLogout.reject(new TypeError('Failed to fetch')));
    // La respuesta antigua no consulta /me, no libera la guarda ni el bloqueo del cierre nuevo.
    expect(api.mes()).toHaveLength(1);
    expect(signOut()).toHaveAttribute('aria-busy', 'true');
    expect(save()).toBeDisabled();
    await u.click(signOut());
    expect(api.logouts()).toHaveLength(2);

    await act(async () => newLogout.resolve(new Response(null, { status: 204 })));
    await expectSignedOut();
    expect(api.logouts()).toHaveLength(2);
    expect(api.unexpected).toEqual([]);
  });

  it('an old PATCH that answers 401 after signing out and signing in again does not close the new session', async () => {
    const u = userEvent.setup();
    const patch = deferred();
    const api = stubApi({
      'GET /api/auth/me': [ok({ user })],
      'GET /api/profile': [ok(saved)],
      'PATCH /api/profile': [patch.reply],
      'POST /api/auth/logout': [noContent],
      'POST /api/auth/login': [ok({ user: { ...user, email: 'bea@example.com' } })],
    });
    renderProfile();
    await ready();
    await editDraft(u);
    await u.click(save());
    await u.click(signOut());
    await expectSignedOut();
    await u.type(screen.getByLabelText('Email'), 'bea@example.com');
    await u.type(screen.getByLabelText('Password'), 'correct horse battery');
    await u.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(await screen.findByTestId('signed-in-as')).toHaveTextContent('bea@example.com');

    await act(async () => patch.resolve(unauthenticated()));
    expect(screen.getByTestId('signed-in-as')).toHaveTextContent('bea@example.com');
    expect(location()).toHaveTextContent('/');
    expect(api.patches()).toHaveLength(1);
    expect(api.unexpected).toEqual([]);
  });
});

describe('SignOutSection: a profile save and a sign-out at the same time (D-20)', () => {
  it.each([
    ['200', 'ok'],
    ['401 UNAUTHENTICATED', 'unauthenticated'],
    ['network failure', 'network'],
  ] as const)('the PATCH answers %s after the logout 204: no protected content, no extra request', async (_name, kind) => {
    const u = userEvent.setup();
    const patch = deferred();
    const api = stubApi({
      'GET /api/auth/me': [ok({ user })],
      'GET /api/profile': [ok(saved)],
      'PATCH /api/profile': [patch.reply],
      'POST /api/auth/logout': [noContent],
    });
    renderProfile();
    await ready();
    await editDraft(u);
    await u.click(save());
    await u.click(signOut());
    await expectSignedOut();

    await act(async () => {
      if (kind === 'ok') patch.resolve(json(200, { ...saved, availableWeekdays: [0, 1, 3, 5] }));
      else if (kind === 'unauthenticated') patch.resolve(unauthenticated());
      else patch.reject(new TypeError('Failed to fetch'));
    });
    await expectSignedOut();
    expect(api.patches()).toHaveLength(1);
    expect(api.mes()).toHaveLength(1);
    expect(api.unexpected).toEqual([]);
  });

  it('the PATCH answers 200 before the logout 204: saved notice (D-16), Save locked while signing out, then Sign in', async () => {
    const u = userEvent.setup();
    const patch = deferred();
    const pending = deferred();
    const api = stubApi({
      'GET /api/auth/me': [ok({ user })],
      'GET /api/profile': [ok(saved)],
      'PATCH /api/profile': [patch.reply],
      'POST /api/auth/logout': [pending.reply],
    });
    renderProfile();
    await ready();
    await editDraft(u);
    await u.click(save());
    await u.click(signOut());
    await act(async () => patch.resolve(json(200, { ...saved, availableWeekdays: [0, 1, 3, 5] })));
    expect(await screen.findByText('Your profile has been saved.')).toBeInTheDocument();
    expect(save()).toBeDisabled();

    await act(async () => pending.resolve(new Response(null, { status: 204 })));
    await expectSignedOut();
    expect(api.patches()).toHaveLength(1);
    expect(api.logouts()).toHaveLength(1);
    expect(api.unexpected).toEqual([]);
  });
});
