import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';
import { I18nProvider } from '../i18n/I18nProvider';
import { App } from './App';
import { AppRoutes } from './AppRoutes';

const user = { id: 'u-1', email: 'ana@example.com', timezone: 'Europe/Madrid', availableWeekdays: null };

function Location() {
  return <output data-testid="location">{useLocation().pathname}</output>;
}

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}
const health = () => json(200, { status: 'ok', database: 'up' });
const unauthenticated = () => json(401, { error: { code: 'UNAUTHENTICATED', message: 'x', requestId: 'r' } });

/** `fetch` simulado: `/api/health` siempre en verde y `/api/auth/me` con las respuestas dadas, en orden. */
function stubApi(me: (() => Response | Promise<Response>)[] = []) {
  const queue = [...me];
  const fetchMock = vi.fn(async (url: string) => {
    if (url === '/api/health') return health();
    if (url === '/api/auth/me') {
      const next = queue.shift();
      if (!next) throw new Error('unexpected /api/auth/me');
      return next();
    }
    throw new Error(`unexpected fetch ${url}`);
  });
  vi.stubGlobal('fetch', fetchMock);
  return { fetchMock, meCalls: () => fetchMock.mock.calls.filter((call) => call[0] === '/api/auth/me').length };
}

function renderAt(path: string) {
  return render(
    <I18nProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
        <Location />
      </MemoryRouter>
    </I18nProvider>,
  );
}

const location = () => screen.getByTestId('location');

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('AppRoutes (DEV-006, DEV-007 and DEV-008)', () => {
  it('/diagnostics shows the diagnostics view and never restores the session', async () => {
    const { meCalls } = stubApi();
    renderAt('/diagnostics');
    expect(await screen.findByText('All systems operational.')).toBeInTheDocument();
    expect(location()).toHaveTextContent('/diagnostics');
    expect(meCalls()).toBe(0);
  });

  it('/ without a session → /signin (D-3), after a single GET /api/auth/me', async () => {
    const { meCalls } = stubApi([unauthenticated]);
    renderAt('/');
    expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
    expect(location()).toHaveTextContent('/signin');
    expect(meCalls()).toBe(1);
  });

  it('/ with a session shows the provisional view with the email', async () => {
    stubApi([() => json(200, { user })]);
    renderAt('/');
    expect(await screen.findByTestId('signed-in-as')).toHaveTextContent('You are signed in as ana@example.com.');
    expect(location()).toHaveTextContent('/');
  });

  it('with a session, / is inside the app shell: top bar, main and the Today and Profile tabs, Today active (D-2)', async () => {
    stubApi([() => json(200, { user })]);
    renderAt('/');
    const signedIn = await screen.findByTestId('signed-in-as');
    expect(screen.getByRole('main')).toContainElement(signedIn);
    expect(screen.getByRole('banner')).toHaveTextContent('Today');
    const nav = screen.getByRole('navigation', { name: 'Main navigation' });
    const links = within(nav).getAllByRole('link');
    // Navegación progresiva: sin pestañas de pantallas que aún no existen (Program y Progress).
    expect(links.map((link) => link.textContent)).toEqual(['Today', 'Profile']);
    expect(links[0]).toHaveAttribute('aria-current', 'page');
    expect(links[0]).toHaveAttribute('href', '/');
    expect(links[1]).not.toHaveAttribute('aria-current');
    expect(links[1]).toHaveAttribute('href', '/profile');
  });

  it('the access screen, the loading status and the unavailable status are outside the app shell', async () => {
    let release!: (response: Response) => void;
    stubApi([() => new Promise<Response>((resolve) => (release = resolve))]);
    renderAt('/');
    expect(screen.getByText('Loading…')).toHaveAttribute('role', 'status');
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
    expect(screen.queryByTestId('signed-in-as')).not.toBeInTheDocument();
    await act(async () => release(unauthenticated()));
    expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
    expect(screen.queryByRole('banner')).not.toBeInTheDocument();
  });

  it('/signup with a session → /', async () => {
    stubApi([() => json(200, { user })]);
    renderAt('/signup');
    expect(await screen.findByTestId('signed-in-as')).toBeInTheDocument();
    expect(location()).toHaveTextContent('/');
  });

  it('/signin with a session → /', async () => {
    stubApi([() => json(200, { user })]);
    renderAt('/signin');
    expect(await screen.findByTestId('signed-in-as')).toBeInTheDocument();
    expect(location()).toHaveTextContent('/');
  });

  it('/signin without a session shows the form, outside the app shell', async () => {
    stubApi([unauthenticated]);
    renderAt('/signin');
    expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
    expect(location()).toHaveTextContent('/signin');
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
    expect(screen.queryByRole('banner')).not.toBeInTheDocument();
  });

  it('Sign in and Sign up link to each other, without another GET /api/auth/me', async () => {
    const u = userEvent.setup();
    const { meCalls } = stubApi([unauthenticated]);
    renderAt('/signin');
    await u.click(await screen.findByRole('link', { name: 'Create an account' }));
    expect(await screen.findByRole('heading', { name: 'Create your account' })).toBeInTheDocument();
    expect(location()).toHaveTextContent('/signup');
    await u.click(screen.getByRole('link', { name: 'Sign in' }));
    expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
    expect(location()).toHaveTextContent('/signin');
    expect(meCalls()).toBe(1);
  });

  it('/signup without a session shows the form', async () => {
    stubApi([unauthenticated]);
    renderAt('/signup');
    expect(await screen.findByRole('heading', { name: 'Create your account' })).toBeInTheDocument();
    expect(location()).toHaveTextContent('/signup');
  });

  it('shows the loading status while the session is being restored', async () => {
    let release!: (response: Response) => void;
    stubApi([() => new Promise<Response>((resolve) => (release = resolve))]);
    renderAt('/');
    expect(screen.getByText('Loading…')).toHaveAttribute('role', 'status');
    await act(async () => release(unauthenticated()));
    expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
  });

  it.each(['/', '/signin', '/signup'])('%s when the session is unavailable: translated message and retry', async (path) => {
    const u = userEvent.setup();
    const { meCalls } = stubApi([() => json(503, { error: { code: 'TEMPORARILY_UNAVAILABLE', message: 'x' } }), () => json(200, { user })]);
    renderAt(path);
    expect(await screen.findByRole('alert')).toHaveTextContent('We could not check your session.');
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
    await u.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByTestId('signed-in-as')).toBeInTheDocument();
    expect(meCalls()).toBe(2);
  });

  it.each(['/today', '/does/not/exist'])('%s → / → /signin without a session', async (path) => {
    stubApi([unauthenticated]);
    renderAt(path);
    expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
    expect(location()).toHaveTextContent('/signin');
  });

  // QA-M11-001 (QA-01): esta prueba no recarga ni vuelve a consultar /me (solo hace el 401 inicial y
  // el registro). La restauración tras recargar la comprueba la siguiente prueba.
  it('a successful registration signs in and leads to the provisional view, without another GET /me', async () => {
    const u = userEvent.setup();
    const registered = { ...user, email: 'bea@example.com' };
    const fetchMock = vi.fn(async (url: string) => {
      if (url === '/api/auth/me') return unauthenticated();
      if (url === '/api/auth/register') return json(201, { user: registered });
      throw new Error(`unexpected fetch ${url}`);
    });
    vi.stubGlobal('fetch', fetchMock);
    renderAt('/signup');
    await u.type(await screen.findByLabelText('Email'), 'Bea@Example.com');
    await u.type(screen.getByLabelText('Password'), 'correct horse battery');
    await u.click(screen.getByRole('button', { name: 'Create account' }));
    expect(await screen.findByTestId('signed-in-as')).toHaveTextContent('bea@example.com');
    expect(location()).toHaveTextContent('/');
    expect(fetchMock.mock.calls.map((call) => call[0])).toEqual(['/api/auth/me', '/api/auth/register']);
  });

  it('a successful sign-in signs in and leads to the provisional view, without another GET /me', async () => {
    const u = userEvent.setup();
    const fetchMock = vi.fn(async (url: string) => {
      if (url === '/api/auth/me') return unauthenticated();
      if (url === '/api/auth/login') return json(200, { user: { ...user, email: 'bea@example.com' } });
      throw new Error(`unexpected fetch ${url}`);
    });
    vi.stubGlobal('fetch', fetchMock);
    renderAt('/');
    await u.type(await screen.findByLabelText('Email'), 'Bea@Example.com');
    await u.type(screen.getByLabelText('Password'), 'correct horse battery');
    await u.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(await screen.findByTestId('signed-in-as')).toHaveTextContent('bea@example.com');
    expect(location()).toHaveTextContent('/');
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument();
    expect(fetchMock.mock.calls.map((call) => call[0])).toEqual(['/api/auth/me', '/api/auth/login']);
  });

  it('after a full remount (a reload), a new app instance restores the session only from GET /api/auth/me', async () => {
    const u = userEvent.setup();
    const registered = { ...user, email: 'bea@example.com' };

    // 1. Primera instancia: sin sesión, se registra y queda autenticada.
    const first = vi.fn(async (url: string) => {
      if (url === '/api/auth/me') return unauthenticated();
      if (url === '/api/auth/register') return json(201, { user: registered });
      throw new Error(`unexpected fetch ${url}`);
    });
    vi.stubGlobal('fetch', first);
    const firstApp = renderAt('/signup');
    await u.type(await screen.findByLabelText('Email'), 'bea@example.com');
    await u.type(screen.getByLabelText('Password'), 'correct horse battery');
    await u.click(screen.getByRole('button', { name: 'Create account' }));
    expect(await screen.findByTestId('signed-in-as')).toHaveTextContent('bea@example.com');

    // 2. Se desmonta por completo: no queda ningún árbol de React ni SessionProvider.
    firstApp.unmount();
    expect(screen.queryByTestId('signed-in-as')).not.toBeInTheDocument();
    expect(firstApp.container).toBeEmptyDOMElement();

    // 3. Nueva instancia con otro fetch: /me responde 200, pero solo cuando la prueba lo libera.
    let releaseMe!: () => void;
    const second = vi.fn(async (url: string) => {
      if (url === '/api/auth/me') {
        await new Promise<void>((resolve) => (releaseMe = resolve));
        return json(200, { user: registered });
      }
      throw new Error(`unexpected fetch ${url}`);
    });
    vi.stubGlobal('fetch', second);
    renderAt('/');

    // 4. Arranca sin sesión conocida: nada se ha heredado de la primera instancia.
    expect(screen.getByText('Loading…')).toHaveAttribute('role', 'status');
    expect(screen.queryByTestId('signed-in-as')).not.toBeInTheDocument();
    await waitFor(() => expect(second).toHaveBeenCalledTimes(1));
    expect(second).toHaveBeenCalledWith('/api/auth/me', expect.objectContaining({ method: 'GET', credentials: 'same-origin' }));

    // 5–6. El servidor confirma la sesión y la interfaz muestra el usuario recuperado.
    await act(async () => releaseMe());
    expect(await screen.findByTestId('signed-in-as')).toHaveTextContent('You are signed in as bea@example.com.');
    expect(location()).toHaveTextContent('/');
    expect(second.mock.calls.map((call) => call[0])).toEqual(['/api/auth/me']);
  });

  it('App mounts the browser router', async () => {
    stubApi();
    window.history.pushState({}, '', '/diagnostics');
    render(
      <I18nProvider>
        <App />
      </I18nProvider>,
    );
    expect(await screen.findByText('All systems operational.')).toBeInTheDocument();
    expect(window.location.pathname).toBe('/diagnostics');
  });
});
