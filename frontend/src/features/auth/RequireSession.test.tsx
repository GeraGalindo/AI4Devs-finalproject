import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useLayoutEffect, useState } from 'react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { I18nProvider } from '../../i18n/I18nProvider';
import { apiRequest, ApiError } from '../../shared/api/client';
import { RequireSession } from './RequireSession';
import { useAuthenticatedRequest } from './session';
import { SessionProvider } from './SessionProvider';

/**
 * Rutas protegidas y caducidad de la sesión durante el uso (DEV-006; HU-05, criterio 4), con el
 * `SessionProvider` y el cliente HTTP reales y `fetch` simulado. Se comprueba la **ruta** a la que
 * se llega, no solo que se llame a una función.
 */
const user = { id: 'u-1', email: 'ana@example.com', timezone: 'Europe/Madrid', availableWeekdays: null };
const PROTECTED = '/api/protected-test';

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}
const apiError = (status: number, code: string) => () => json(status, { error: { code, message: 'x', requestId: 'r' } });
const me200 = () => json(200, { user });

/** `fetch` simulado: `/me` y la ruta protegida responden con las colas dadas, en orden. */
function stubApi(me: (() => Response | Promise<Response>)[], protectedResponses: (() => Response | Promise<Response>)[] = []) {
  const queues: Record<string, (() => Response | Promise<Response>)[]> = { '/api/auth/me': [...me], [PROTECTED]: [...protectedResponses] };
  const fetchMock = vi.fn(async (url: string) => {
    const next = queues[url]?.shift();
    if (!next) throw new Error(`unexpected fetch ${url}`);
    return next();
  });
  vi.stubGlobal('fetch', fetchMock);
  return { calls: (url: string) => fetchMock.mock.calls.filter((call) => call[0] === url).length };
}

/**
 * Lecturas de `ProtectedProbe` ya terminadas (con éxito o con error). Permite esperar a que acaben
 * todas antes de comprobar cuántas transiciones hubo (D-11, Prompt 59).
 */
let settledReads = 0;

/** Pantalla protegida de prueba: una lectura autenticada por cada clic, y muestra su resultado. */
function ProtectedProbe() {
  const authenticated = useAuthenticatedRequest();
  const [result, setResult] = useState('idle');
  const read = () =>
    authenticated(() => apiRequest('GET', PROTECTED)).then(
      () => setResult('ok'),
      (error: unknown) => setResult(error instanceof ApiError ? `error:${error.kind}:${error.status ?? ''}:${error.code ?? ''}` : 'error'),
    ).finally(() => {
      settledReads += 1;
    });
  return (
    <>
      <p data-testid="protected">protected</p>
      <button type="button" onClick={read}>
        read
      </button>
      <button type="button" onClick={() => void Promise.all([read(), read()])}>
        read twice
      </button>
      <output data-testid="result">{result}</output>
    </>
  );
}

/**
 * Montajes de la pantalla de acceso (D-11, Prompt 59). Se cuentan en un efecto de *layout*, que
 * React ejecuta en el mismo *commit* que pone el elemento en el DOM: lo que la prueba ve y lo que
 * cuenta van a la par. Con un efecto pasivo, que React ejecuta después con su planificador
 * (`setImmediate` en jsdom), la prueba podía encontrar el elemento antes de que se contara.
 */
let signUpMounts = 0;
function SignUpProbe() {
  useLayoutEffect(() => {
    signUpMounts += 1;
  }, []);
  return <p data-testid="signup">signup</p>;
}

function Location() {
  return <output data-testid="location">{useLocation().pathname}</output>;
}

function renderAt(path: string) {
  return render(
    <I18nProvider>
      <MemoryRouter initialEntries={[path]}>
        <SessionProvider>
          <Routes>
            <Route path="/signup" element={<SignUpProbe />} />
            <Route element={<RequireSession />}>
              <Route path="/" element={<ProtectedProbe />} />
            </Route>
          </Routes>
        </SessionProvider>
        <Location />
      </MemoryRouter>
    </I18nProvider>,
  );
}

const location = () => screen.getByTestId('location');

beforeEach(() => {
  signUpMounts = 0;
  settledReads = 0;
});

/**
 * Espera a que terminen las `reads` lecturas y, después, a que la pantalla de acceso esté en el
 * DOM. Quien llama comprueba entonces el número exacto de montajes: una segunda transición que la
 * desmontara y volviera a montar quedaría contada.
 */
async function settled(reads: number) {
  await waitFor(() => expect(settledReads).toBe(reads));
  await screen.findByTestId('signup');
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('RequireSession', () => {
  it('does not render protected content while the session is being restored', async () => {
    let release!: (response: Response) => void;
    stubApi([() => new Promise<Response>((resolve) => (release = resolve))]);
    renderAt('/');
    expect(screen.getByText('Loading…')).toHaveAttribute('role', 'status');
    expect(screen.queryByTestId('protected')).not.toBeInTheDocument();
    await act(async () => release(me200()));
    expect(await screen.findByTestId('protected')).toBeInTheDocument();
  });

  it('unavailable (503) is not "signed out": no protected content, an alert and a manual retry of /me', async () => {
    const { calls } = stubApi([apiError(503, 'TEMPORARILY_UNAVAILABLE'), me200]);
    renderAt('/');
    expect(await screen.findByRole('alert')).toHaveTextContent('We could not check your session.');
    expect(screen.queryByTestId('protected')).not.toBeInTheDocument();
    expect(location()).toHaveTextContent('/');
    expect(calls('/api/auth/me')).toBe(1);
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByTestId('protected')).toBeInTheDocument();
    expect(calls('/api/auth/me')).toBe(2);
  });

  it('a network error on /me is also unavailable, not unauthenticated', async () => {
    stubApi([() => Promise.reject(new TypeError('Failed to fetch'))]);
    renderAt('/');
    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(screen.queryByTestId('signup')).not.toBeInTheDocument();
    expect(location()).toHaveTextContent('/');
  });

  it('without a session goes to /signup (until Sign in exists, D-3)', async () => {
    stubApi([apiError(401, 'UNAUTHENTICATED')]);
    renderAt('/');
    expect(await screen.findByTestId('signup')).toBeInTheDocument();
    expect(location()).toHaveTextContent('/signup');
    expect(screen.queryByTestId('protected')).not.toBeInTheDocument();
  });

  it('a 401 UNAUTHENTICATED during use leads to the access screen, without querying /me again', async () => {
    const { calls } = stubApi([me200], [apiError(401, 'UNAUTHENTICATED')]);
    renderAt('/');
    await userEvent.click(await screen.findByRole('button', { name: 'read' }));
    expect(await screen.findByTestId('signup')).toBeInTheDocument();
    expect(location()).toHaveTextContent('/signup');
    expect(screen.queryByTestId('protected')).not.toBeInTheDocument();
    expect(calls('/api/auth/me')).toBe(1);
    expect(calls(PROTECTED)).toBe(1);
    await settled(1);
    expect(signUpMounts).toBe(1);
  });

  it('two requests failing with 401 at the same time produce a single transition', async () => {
    stubApi([me200], [apiError(401, 'UNAUTHENTICATED'), apiError(401, 'UNAUTHENTICATED')]);
    renderAt('/');
    await userEvent.click(await screen.findByRole('button', { name: 'read twice' }));
    expect(await screen.findByTestId('signup')).toBeInTheDocument();
    await settled(2);
    expect(signUpMounts).toBe(1);
    expect(location()).toHaveTextContent('/signup');
  });

  it.each([
    ['401 INVALID_CREDENTIALS (not an expiry)', apiError(401, 'INVALID_CREDENTIALS'), 'error:http:401:INVALID_CREDENTIALS'],
    ['403 CSRF_REJECTED', apiError(403, 'CSRF_REJECTED'), 'error:http:403:CSRF_REJECTED'],
    ['503 TEMPORARILY_UNAVAILABLE', apiError(503, 'TEMPORARILY_UNAVAILABLE'), 'error:http:503:TEMPORARILY_UNAVAILABLE'],
    ['a network error', () => Promise.reject(new TypeError('Failed to fetch')), 'error:network::'],
  ])('%s does not sign out: the error reaches the screen, once, without a retry', async (_name, response, expected) => {
    const { calls } = stubApi([me200], [response]);
    renderAt('/');
    await userEvent.click(await screen.findByRole('button', { name: 'read' }));
    expect(await screen.findByText(expected)).toBeInTheDocument();
    expect(screen.getByTestId('protected')).toBeInTheDocument();
    expect(location()).toHaveTextContent('/');
    expect(calls(PROTECTED)).toBe(1);
    expect(calls('/api/auth/me')).toBe(1);
  });
});
