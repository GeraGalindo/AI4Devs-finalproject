import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';
import { AppRoutes } from '../../app/AppRoutes';
import { I18nProvider } from '../../i18n/I18nProvider';

/**
 * Pantalla de perfil (DEV-008; HU-06, HU-07, CT-02 y CT-03) con las rutas, el `SessionProvider`,
 * `useAuthenticatedRequest` y el cliente HTTP reales, y `fetch` simulado. El `409` es un *mock*
 * del contrato: no prueba la restricción real del backend (DEV-016).
 */
const user = { id: 'u-1', email: 'ana@example.com', timezone: 'Europe/Madrid', availableWeekdays: [1, 3, 5] };
const saved = { timezone: 'Europe/Madrid', availableWeekdays: [1, 3, 5] };

type Reply = () => Response | Promise<Response>;

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}
const ok = (body: unknown): Reply => () => json(200, body);
const apiError =
  (status: number, code: string, details?: unknown): Reply =>
  () =>
    json(status, { error: { code, message: 'technical text', ...(details ? { details } : {}), requestId: 'r' } });
const networkError: Reply = () => Promise.reject(new TypeError('Failed to fetch'));

/** Una respuesta que se resuelve a mano, para probar peticiones en curso. */
function deferred() {
  let resolve!: (response: Response) => void;
  const promise = new Promise<Response>((r) => (resolve = r));
  return { reply: (() => promise) as Reply, resolve };
}

interface Call {
  method: string;
  url: string;
  headers: Record<string, string>;
  body: unknown;
}

/** `fetch` simulado con una cola por `MÉTODO url`. Una petición sin respuesta preparada falla la prueba. */
function stubApi(queues: Record<string, Reply[]>) {
  const calls: Call[] = [];
  const fetchMock = vi.fn(async (url: string, init: RequestInit = {}) => {
    const method = init.method ?? 'GET';
    calls.push({
      method,
      url,
      headers: { ...(init.headers as Record<string, string>) },
      body: typeof init.body === 'string' ? JSON.parse(init.body) : undefined,
    });
    const next = queues[`${method} ${url}`]?.shift();
    if (!next) throw new Error(`unexpected fetch ${method} ${url}`);
    return next();
  });
  vi.stubGlobal('fetch', fetchMock);
  const of = (method: string, url: string) => calls.filter((c) => c.method === method && c.url === url);
  return { calls, patches: () => of('PATCH', '/api/profile'), gets: () => of('GET', '/api/profile'), mes: () => of('GET', '/api/auth/me') };
}

function Location() {
  return <output data-testid="location">{useLocation().pathname}</output>;
}

function renderProfile() {
  return render(
    <I18nProvider>
      <MemoryRouter initialEntries={['/profile']}>
        <AppRoutes />
        <Location />
      </MemoryRouter>
    </I18nProvider>,
  );
}

const day = (name: string) => screen.getByRole('checkbox', { name });
const save = () => screen.getByRole('button', { name: 'Save changes' });
const timezone = () => screen.getByRole('combobox', { name: 'Time zone' });

async function ready() {
  return screen.findByRole('heading', { name: 'Profile' });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('ProfilePage: load (HU-06, HU-07 and CT-02)', () => {
  it('is a protected route in the app shell, with the Profile tab active and its title', async () => {
    stubApi({ 'GET /api/auth/me': [ok({ user })], 'GET /api/profile': [ok(saved)] });
    renderProfile();
    await ready();
    const nav = screen.getByRole('navigation', { name: 'Main navigation' });
    const links = within(nav).getAllByRole('link');
    expect(links.map((link) => link.textContent)).toEqual(['Today', 'Profile']);
    expect(within(nav).getByRole('link', { name: 'Profile' })).toHaveAttribute('aria-current', 'page');
    expect(within(nav).getByRole('link', { name: 'Today' })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('banner')).toHaveTextContent('Profile');
    expect(screen.getByRole('main')).toContainElement(screen.getByRole('heading', { name: 'Profile' }));
  });

  it('shows a loading status, then the saved days (Monday to Sunday) and time zone', async () => {
    const profile = deferred();
    stubApi({ 'GET /api/auth/me': [ok({ user })], 'GET /api/profile': [profile.reply] });
    renderProfile();
    expect(await screen.findByText('Loading…')).toHaveAttribute('role', 'status');
    await act(async () => profile.resolve(json(200, saved)));
    await ready();
    const boxes = screen.getAllByRole('checkbox');
    expect(boxes.map((box) => box.getAttribute('value'))).toEqual(['1', '2', '3', '4', '5', '6', '0']);
    expect(boxes.filter((box) => (box as HTMLInputElement).checked).map((box) => box.getAttribute('value'))).toEqual(['1', '3', '5']);
    expect(day('Monday')).toBeChecked();
    expect(day('Sunday')).not.toBeChecked();
    expect(timezone()).toHaveValue('Europe/Madrid');
    expect(screen.getByRole('group', { name: 'Training days' })).toHaveAccessibleDescription('Choose from 2 to 6 days.');
  });

  it('asks to choose the days when they are not set yet (HU-06, criterion 2)', async () => {
    stubApi({ 'GET /api/auth/me': [ok({ user })], 'GET /api/profile': [ok({ timezone: 'UTC', availableWeekdays: null })] });
    renderProfile();
    await ready();
    expect(screen.getByText('Choose your training days before you start a program.').closest('.cc-alert')).toHaveAttribute('role', 'status');
    expect(screen.getAllByRole('checkbox').every((box) => !(box as HTMLInputElement).checked)).toBe(true);
  });

  it('a 503 on the read shows the error and a manual retry, without signing out', async () => {
    const api = stubApi({
      'GET /api/auth/me': [ok({ user })],
      'GET /api/profile': [apiError(503, 'TEMPORARILY_UNAVAILABLE'), ok(saved)],
    });
    renderProfile();
    expect(await screen.findByRole('alert')).toHaveTextContent('The service is temporarily unavailable. Please try again.');
    expect(screen.queryByText('technical text')).not.toBeInTheDocument();
    expect(api.gets()).toHaveLength(1);
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    await ready();
    expect(api.gets()).toHaveLength(2);
    expect(screen.getByTestId('location')).toHaveTextContent('/profile');
  });

  it('a network error on the read is also retried only by hand', async () => {
    const api = stubApi({ 'GET /api/auth/me': [ok({ user })], 'GET /api/profile': [networkError] });
    renderProfile();
    expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong. Please try again.');
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
    expect(api.gets()).toHaveLength(1);
  });

  it('a 401 UNAUTHENTICATED on GET /api/profile ends the session and leads to /signup (DEV-006 CA5)', async () => {
    const api = stubApi({ 'GET /api/auth/me': [ok({ user })], 'GET /api/profile': [apiError(401, 'UNAUTHENTICATED')] });
    renderProfile();
    expect(await screen.findByRole('heading', { name: 'Create your account' })).toBeInTheDocument();
    expect(screen.getByTestId('location')).toHaveTextContent('/signup');
    expect(screen.queryByRole('heading', { name: 'Profile' })).not.toBeInTheDocument();
    expect(api.mes()).toHaveLength(1);
  });

  it('ignores a read that arrives after leaving the page', async () => {
    const late = deferred();
    stubApi({ 'GET /api/auth/me': [ok({ user })], 'GET /api/profile': [late.reply, ok(saved)] });
    renderProfile();
    await screen.findByText('Loading…');
    await userEvent.click(await screen.findByRole('link', { name: 'Today' }));
    expect(await screen.findByTestId('signed-in-as')).toBeInTheDocument();
    await act(async () => late.resolve(json(200, { timezone: 'Asia/Tokyo', availableWeekdays: [0, 6] })));
    await userEvent.click(screen.getByRole('link', { name: 'Profile' }));
    await ready();
    expect(timezone()).toHaveValue('Europe/Madrid');
    expect(day('Saturday')).not.toBeChecked();
  });
});

describe('ProfilePage: save (HU-06, HU-07, CT-05)', () => {
  it('sends only the changed field, with CSRF, and shows the canonical response', async () => {
    const api = stubApi({
      'GET /api/auth/me': [ok({ user })],
      'GET /api/profile': [ok(saved)],
      'PATCH /api/profile': [ok({ timezone: 'Europe/Madrid', availableWeekdays: [0, 1, 3, 5] }), ok({ timezone: 'America/Bogota', availableWeekdays: [0, 1, 3, 5] })],
    });
    renderProfile();
    await ready();

    await userEvent.click(day('Sunday'));
    await userEvent.click(save());
    expect((await screen.findByText('Your profile has been saved.')).closest('.cc-alert')).toHaveAttribute('role', 'status');
    const [first] = api.patches();
    expect(first?.body).toEqual({ availableWeekdays: [0, 1, 3, 5] });
    expect(first?.headers).toMatchObject({ 'X-CSRF-Protection': '1', 'Content-Type': 'application/json' });
    expect(day('Sunday')).toBeChecked();

    await userEvent.selectOptions(timezone(), 'America/Bogota');
    expect(screen.queryByText('Your profile has been saved.')).not.toBeInTheDocument();
    await userEvent.click(save());
    await screen.findByText('Your profile has been saved.');
    expect(api.patches()[1]?.body).toEqual({ timezone: 'America/Bogota' });
    expect(timezone()).toHaveValue('America/Bogota');
  });

  it('with nothing changed, says so and sends nothing', async () => {
    const api = stubApi({ 'GET /api/auth/me': [ok({ user })], 'GET /api/profile': [ok(saved)] });
    renderProfile();
    await ready();
    await userEvent.click(save());
    expect(await screen.findByText('There are no changes to save.')).toBeInTheDocument();
    expect(api.patches()).toHaveLength(0);
  });

  it.each([
    ['one day', ['Wednesday', 'Friday'], 'Choose at least 2 days.'],
    ['seven days', ['Tuesday', 'Thursday', 'Saturday', 'Sunday'], 'Choose at most 6 days.'],
  ])('rejects %s locally, next to the field, without a request', async (_label, toggles, message) => {
    const api = stubApi({ 'GET /api/auth/me': [ok({ user })], 'GET /api/profile': [ok(saved)] });
    renderProfile();
    await ready();
    for (const name of toggles) await userEvent.click(day(name));
    await userEvent.click(save());
    expect(await screen.findByRole('alert')).toHaveTextContent('Some fields are not valid. Check them and try again.');
    const group = screen.getByRole('group', { name: 'Training days' });
    expect(group).toHaveAttribute('aria-invalid', 'true');
    expect(group).toHaveAccessibleDescription(`Choose from 2 to 6 days. ${message}`);
    expect(day('Monday')).toHaveFocus();
    expect(api.patches()).toHaveLength(0);
  });

  it('blocks a second save while one is in flight (double click and Enter)', async () => {
    const pending = deferred();
    const api = stubApi({ 'GET /api/auth/me': [ok({ user })], 'GET /api/profile': [ok(saved)], 'PATCH /api/profile': [pending.reply] });
    renderProfile();
    await ready();
    await userEvent.click(day('Sunday'));
    await userEvent.dblClick(save());
    await userEvent.type(timezone(), '{Enter}');
    await userEvent.keyboard('{Enter}');
    expect(save()).toHaveAttribute('aria-busy', 'true');
    expect(api.patches()).toHaveLength(1);
    await act(async () => pending.resolve(json(200, { timezone: 'Europe/Madrid', availableWeekdays: [0, 1, 3, 5] })));
    await screen.findByText('Your profile has been saved.');
    expect(api.patches()).toHaveLength(1);
  });

  it('two submits in the same tick (before any re-render) send a single PATCH', async () => {
    const pending = deferred();
    const api = stubApi({ 'GET /api/auth/me': [ok({ user })], 'GET /api/profile': [ok(saved)], 'PATCH /api/profile': [pending.reply] });
    renderProfile();
    await ready();
    await userEvent.click(day('Sunday'));
    const form = save().closest('form') as HTMLFormElement;
    act(() => {
      fireEvent.submit(form);
      fireEvent.submit(form);
    });
    expect(api.patches()).toHaveLength(1);
    await act(async () => pending.resolve(json(200, { timezone: 'Europe/Madrid', availableWeekdays: [0, 1, 3, 5] })));
    await screen.findByText('Your profile has been saved.');
  });

  it('shows a 400 next to the field from error.invalidFields and keeps the draft', async () => {
    stubApi({
      'GET /api/auth/me': [ok({ user })],
      'GET /api/profile': [ok(saved)],
      'PATCH /api/profile': [apiError(400, 'VALIDATION_ERROR', { fields: [{ path: 'body.timezone', message: 'technical text' }] })],
    });
    renderProfile();
    await ready();
    await userEvent.selectOptions(timezone(), 'Asia/Tokyo');
    await userEvent.click(save());
    expect(await screen.findByRole('alert')).toHaveTextContent('Some fields are not valid.');
    expect(timezone()).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText('Enter a valid IANA time zone, for example Europe/Madrid.')).toBeInTheDocument();
    expect(screen.queryByText('technical text')).not.toBeInTheDocument();
    expect(timezone()).toHaveValue('Asia/Tokyo');
  });

  it('a 409 AVAILABILITY_LOCKED (mocked, D-5) shows why next to the days and keeps the draft', async () => {
    const api = stubApi({
      'GET /api/auth/me': [ok({ user })],
      'GET /api/profile': [ok(saved)],
      'PATCH /api/profile': [apiError(409, 'AVAILABILITY_LOCKED')],
    });
    renderProfile();
    await ready();
    await userEvent.click(day('Sunday'));
    await userEvent.click(save());
    const message = "Your training days can't be changed while a program is active.";
    expect(await screen.findByRole('alert')).toHaveTextContent(message);
    expect(screen.getByRole('group', { name: 'Training days' })).toHaveAccessibleDescription(`Choose from 2 to 6 days. ${message}`);
    expect(day('Sunday')).toBeChecked();
    expect(save()).toBeEnabled();
    expect(api.patches()).toHaveLength(1);
  });

  it('a 403 is a definite failure: message from the catalog, no uncertainty and no sign-out', async () => {
    stubApi({ 'GET /api/auth/me': [ok({ user })], 'GET /api/profile': [ok(saved)], 'PATCH /api/profile': [apiError(403, 'CSRF_REJECTED')] });
    renderProfile();
    await ready();
    await userEvent.click(day('Sunday'));
    await userEvent.click(save());
    expect(await screen.findByRole('alert')).toHaveTextContent('The request was blocked for security reasons.');
    expect(screen.queryByRole('button', { name: 'Check saved profile' })).not.toBeInTheDocument();
    expect(screen.getByTestId('location')).toHaveTextContent('/profile');
  });

  it('a 401 UNAUTHENTICATED on the PATCH leads to /signup, without repeating it', async () => {
    const api = stubApi({ 'GET /api/auth/me': [ok({ user })], 'GET /api/profile': [ok(saved)], 'PATCH /api/profile': [apiError(401, 'UNAUTHENTICATED')] });
    renderProfile();
    await ready();
    await userEvent.click(day('Sunday'));
    await userEvent.click(save());
    expect(await screen.findByRole('heading', { name: 'Create your account' })).toBeInTheDocument();
    expect(api.patches()).toHaveLength(1);
    expect(api.mes()).toHaveLength(1);
  });

  it('ignores a save that finishes after leaving the page', async () => {
    const pending = deferred();
    stubApi({
      'GET /api/auth/me': [ok({ user })],
      'GET /api/profile': [ok(saved), ok(saved)],
      'PATCH /api/profile': [pending.reply],
    });
    renderProfile();
    await ready();
    await userEvent.click(day('Sunday'));
    await userEvent.click(save());
    await userEvent.click(screen.getByRole('link', { name: 'Today' }));
    await act(async () => pending.resolve(json(200, { timezone: 'Europe/Madrid', availableWeekdays: [0, 1, 3, 5] })));
    await userEvent.click(screen.getByRole('link', { name: 'Profile' }));
    await ready();
    expect(screen.queryByText('Your profile has been saved.')).not.toBeInTheDocument();
    expect(day('Sunday')).not.toBeChecked();
  });

  it('keeps day edits made while the save is in flight, and saves only them next (P60)', async () => {
    const pending = deferred();
    const api = stubApi({
      'GET /api/auth/me': [ok({ user })],
      'GET /api/profile': [ok(saved)],
      'PATCH /api/profile': [pending.reply, ok({ timezone: 'Europe/Madrid', availableWeekdays: [1, 3, 5, 6] })],
    });
    renderProfile();
    await ready();
    await userEvent.click(day('Tuesday'));
    await userEvent.click(save());
    expect(api.patches()[0]?.body).toEqual({ availableWeekdays: [1, 2, 3, 5] });
    // Mientras tanto, con el teclado otro día y con el ratón el mismo día enviado.
    day('Saturday').focus();
    await userEvent.keyboard(' ');
    await userEvent.click(day('Tuesday'));
    await act(async () => pending.resolve(json(200, { timezone: 'Europe/Madrid', availableWeekdays: [1, 2, 3, 5] })));
    expect(save()).not.toHaveAttribute('aria-busy');
    expect(day('Saturday')).toBeChecked();
    expect(day('Tuesday')).not.toBeChecked();
    expect(screen.queryByText('Your profile has been saved.')).not.toBeInTheDocument();
    await userEvent.click(save());
    expect(api.patches()).toHaveLength(2);
    expect(api.patches()[1]?.body).toEqual({ availableWeekdays: [1, 3, 5, 6] });
    expect(await screen.findByText('Your profile has been saved.')).toBeInTheDocument();
  });

  it('keeps a time zone chosen while the days are being saved, and takes the canonical days (P60)', async () => {
    const pending = deferred();
    const api = stubApi({
      'GET /api/auth/me': [ok({ user })],
      'GET /api/profile': [ok(saved)],
      'PATCH /api/profile': [pending.reply, ok({ timezone: 'America/Bogota', availableWeekdays: [0, 1, 3, 5] })],
    });
    renderProfile();
    await ready();
    await userEvent.click(day('Sunday'));
    await userEvent.click(save());
    expect(api.patches()[0]?.body).toEqual({ availableWeekdays: [0, 1, 3, 5] });
    await userEvent.selectOptions(timezone(), 'America/Bogota');
    await act(async () => pending.resolve(json(200, { timezone: 'Europe/Madrid', availableWeekdays: [0, 1, 3, 5] })));
    expect(timezone()).toHaveValue('America/Bogota');
    expect(day('Sunday')).toBeChecked();
    expect(screen.queryByText('Your profile has been saved.')).not.toBeInTheDocument();
    await userEvent.click(save());
    expect(api.patches()[1]?.body).toEqual({ timezone: 'America/Bogota' });
  });

  it('an edit undone before the response does not count: the draft takes the canonical response (P60)', async () => {
    const pending = deferred();
    const api = stubApi({ 'GET /api/auth/me': [ok({ user })], 'GET /api/profile': [ok(saved)], 'PATCH /api/profile': [pending.reply] });
    renderProfile();
    await ready();
    await userEvent.click(day('Sunday'));
    await userEvent.click(save());
    await userEvent.click(day('Saturday'));
    await userEvent.click(day('Saturday'));
    // El servidor devuelve otra zona: lo que se muestra es su respuesta canónica.
    await act(async () => pending.resolve(json(200, { timezone: 'America/Bogota', availableWeekdays: [0, 1, 3, 5] })));
    expect(await screen.findByText('Your profile has been saved.')).toBeInTheDocument();
    expect(timezone()).toHaveValue('America/Bogota');
    expect(day('Saturday')).not.toBeChecked();
    await userEvent.click(save());
    expect(api.patches()).toHaveLength(1);
    expect(screen.getByText('There are no changes to save.')).toBeInTheDocument();
  });
});

describe('ProfilePage: uncertain save (CT-05), never replayed', () => {
  it('after a network error, blocks saving and confirms the change with a GET', async () => {
    const api = stubApi({
      'GET /api/auth/me': [ok({ user })],
      'GET /api/profile': [ok(saved), ok({ timezone: 'Europe/Madrid', availableWeekdays: [0, 1, 3, 5] })],
      'PATCH /api/profile': [networkError],
    });
    renderProfile();
    await ready();
    await userEvent.click(day('Sunday'));
    await userEvent.click(save());
    expect(await screen.findByRole('alert')).toHaveTextContent("We couldn't confirm whether your changes were saved.");
    expect(save()).toBeDisabled();
    await userEvent.click(screen.getByRole('button', { name: 'Check saved profile' }));
    expect(await screen.findByText('Your saved profile already has these changes.')).toBeInTheDocument();
    expect(save()).toBeEnabled();
    expect(day('Sunday')).toBeChecked();
    expect(api.patches()).toHaveLength(1);
    expect(api.gets()).toHaveLength(2);
  });

  it('after a 503, a GET that shows the old profile keeps the edits and allows saving again', async () => {
    const api = stubApi({
      'GET /api/auth/me': [ok({ user })],
      'GET /api/profile': [ok(saved), ok(saved)],
      'PATCH /api/profile': [apiError(503, 'TEMPORARILY_UNAVAILABLE'), ok({ timezone: 'Europe/Madrid', availableWeekdays: [0, 1, 3, 5] })],
    });
    renderProfile();
    await ready();
    await userEvent.click(day('Sunday'));
    await userEvent.click(save());
    await userEvent.click(await screen.findByRole('button', { name: 'Check saved profile' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Your changes were not saved. Review them and save again.');
    expect(day('Sunday')).toBeChecked();
    expect(api.patches()).toHaveLength(1);
    await userEvent.click(save());
    await screen.findByText('Your profile has been saved.');
    expect(api.patches()).toHaveLength(2);
    expect(api.patches()[1]?.body).toEqual({ availableWeekdays: [0, 1, 3, 5] });
  });

  it('if the check also fails, the doubt stays visible with a manual check, and nothing is resent', async () => {
    const api = stubApi({
      'GET /api/auth/me': [ok({ user })],
      'GET /api/profile': [ok(saved), networkError, ok(saved)],
      'PATCH /api/profile': [networkError],
    });
    renderProfile();
    await ready();
    await userEvent.click(day('Sunday'));
    await userEvent.click(save());
    await userEvent.click(await screen.findByRole('button', { name: 'Check saved profile' }));
    expect(await screen.findByText("We still couldn't check your saved profile. Try again.")).toBeInTheDocument();
    expect(save()).toBeDisabled();
    await userEvent.click(screen.getByRole('button', { name: 'Check saved profile' }));
    expect(await screen.findByText('Your changes were not saved. Review them and save again.')).toBeInTheDocument();
    expect(api.patches()).toHaveLength(1);
    expect(api.gets()).toHaveLength(3);
  });

  it('keeps edits made while in doubt, even if the check confirms the earlier save', async () => {
    stubApi({
      'GET /api/auth/me': [ok({ user })],
      'GET /api/profile': [ok(saved), ok({ timezone: 'Europe/Madrid', availableWeekdays: [0, 1, 3, 5] })],
      'PATCH /api/profile': [networkError],
    });
    renderProfile();
    await ready();
    await userEvent.click(day('Sunday'));
    await userEvent.click(save());
    await screen.findByRole('button', { name: 'Check saved profile' });
    await userEvent.click(day('Saturday'));
    await userEvent.click(screen.getByRole('button', { name: 'Check saved profile' }));
    await screen.findByText('Your saved profile already has these changes.');
    expect(day('Saturday')).toBeChecked();
    expect(day('Sunday')).toBeChecked();
  });
});
