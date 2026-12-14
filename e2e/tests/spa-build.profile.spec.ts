import { expect, test, type Page } from '@playwright/test';
import { findUsers, uniqueEmail } from '../support/db.ts';
import { expectNoHorizontalScroll, expectTouchTargets, watchPage } from '../support/page-problems.ts';

/**
 * Perfil y acceso de extremo a extremo (DEV-008 y DEV-007; HU-05, HU-06 y HU-07; D-7): registro real
 * → pestaña *Profile* → `GET /api/profile` → `PATCH /api/profile` parcial → PostgreSQL
 * (`calicoach_e2e`) → recarga → *Sign out* real (`POST /api/auth/logout`, cookie revocada en el
 * servidor) → *Sign in* real con las mismas credenciales (y antes, el mismo `401` genérico para una
 * contraseña incorrecta y un email sin cuenta) → preferencias conservadas → caducidad de la sesión
 * **durante el uso** con el `401 UNAUTHENTICATED` real de `GET /api/profile` (CA5 de DEV-006). En el
 * build real con la CSP.
 *
 * Presupuesto de registros (D-3b): **1** en este archivo, más los 4 de `spa-build.signup.spec.ts`:
 * 5 por ejecución, el límite del backend por proceso. DEV-007 amplía este recorrido **sin registrar a
 * nadie más**. Presupuesto de `login` (10 cada 15 minutos por IP y proceso): **3** intentos, solo en
 * este archivo. Sin reintentos.
 *
 * La caducidad se provoca borrando la *cookie* de sesión en el contexto aislado del navegador
 * mientras la SPA sigue con la sesión en memoria; después se navega de *Today* a *Profile* sin
 * recargar. Ni rutas de prueba ni cambios de seguridad.
 */
const PASSWORD = 'correct horse battery staple';
const ME_UNAUTHENTICATED = { method: 'GET', path: '/api/auth/me', status: 401 };
const PROFILE_UNAUTHENTICATED = { method: 'GET', path: '/api/profile', status: 401 };
const LOGIN_INVALID = { method: 'POST', path: '/api/auth/login', status: 401 };
const GENERIC_LOGIN_ERROR = 'Incorrect email or password.';

test.use({ viewport: { width: 320, height: 640 }, timezoneId: 'America/Bogota' });
test.describe.configure({ retries: 0 });

function countRequests(page: Page, method: string, path: string): () => number {
  let count = 0;
  page.on('request', (request) => {
    if (request.method() === method && new URL(request.url()).pathname === path) count += 1;
  });
  return () => count;
}

const isProfile = (method: string) => (r: { url(): string; request(): { method(): string } }) =>
  new URL(r.url()).pathname === '/api/profile' && r.request().method() === method;

const isAuth = (path: string) => (r: { url(): string; request(): { method(): string } }) =>
  new URL(r.url()).pathname === path && r.request().method() === 'POST';

test('a user sets training days and time zone, signs out and back in, keeps them, and is sent to sign in when the session expires during use', async ({
  page,
  context,
  request,
}) => {
  const problems = await watchPage(page, [ME_UNAUTHENTICATED, PROFILE_UNAUTHENTICATED, LOGIN_INVALID]);
  const registrations = countRequests(page, 'POST', '/api/auth/register');
  const logins = countRequests(page, 'POST', '/api/auth/login');
  const logouts = countRequests(page, 'POST', '/api/auth/logout');
  const meRequests = countRequests(page, 'GET', '/api/auth/me');
  const email = uniqueEmail('Profile').toLowerCase();

  // 1. Sin sesión, `/` lleva a *Sign in* (D-3); de ahí, a *Sign up* y registro real (el único de este archivo).
  await page.goto('/');
  await expect(page).toHaveURL(/\/signin$/);
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  await page.getByRole('link', { name: 'Create an account' }).click();
  await expect(page).toHaveURL(/\/signup$/);
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(PASSWORD);
  await page.getByRole('button', { name: 'Create account' }).click();
  await expect(page.getByTestId('signed-in-as')).toHaveText(`You are signed in as ${email}.`);

  // 2. Pestaña *Profile* → GET /api/profile real: zona del registro y días sin configurar.
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await expect(nav.getByRole('link')).toHaveCount(2);
  const firstRead = page.waitForResponse(isProfile('GET'));
  await nav.getByRole('link', { name: 'Profile' }).click();
  const read = await firstRead;
  expect(read.status()).toBe(200);
  expect(await read.json()).toEqual({ timezone: 'America/Bogota', availableWeekdays: null });
  expect(read.headers()['cache-control']).toBe('no-store');
  await expect(page).toHaveURL(/\/profile$/);
  await expect(page.getByRole('heading', { name: 'Profile' })).toBeVisible();
  await expect(page.getByRole('banner')).toHaveText('Profile');
  await expect(nav.getByRole('link', { name: 'Profile' })).toHaveAttribute('aria-current', 'page');
  await expect(page.getByText('Choose your training days before you start a program.')).toBeVisible();
  await expect(page.getByRole('combobox', { name: 'Time zone' })).toHaveValue('America/Bogota');
  await expectNoHorizontalScroll(page);
  await expectTouchTargets(page);

  // 3. Lunes, miércoles y viernes, y Europe/Madrid → un PATCH con los dos campos, CSRF y la respuesta canónica.
  for (const day of ['Friday', 'Monday', 'Wednesday']) await page.getByRole('checkbox', { name: day }).check();
  await page.getByRole('combobox', { name: 'Time zone' }).selectOption('Europe/Madrid');
  let patch = page.waitForResponse(isProfile('PATCH'));
  await page.getByRole('button', { name: 'Save changes' }).click();
  let response = await patch;
  expect(response.status()).toBe(200);
  expect(response.request().postDataJSON()).toEqual({ availableWeekdays: [1, 3, 5], timezone: 'Europe/Madrid' });
  expect(response.request().headers()['x-csrf-protection']).toBe('1');
  expect(await response.json()).toEqual({ timezone: 'Europe/Madrid', availableWeekdays: [1, 3, 5] });
  await expect(page.getByText('Your profile has been saved.')).toBeVisible();
  await expect(page.getByText('Choose your training days before you start a program.')).toHaveCount(0);

  // 4. Cambio solo de días: el PATCH lleva solo `availableWeekdays`.
  await page.getByRole('checkbox', { name: 'Friday' }).uncheck();
  await page.getByRole('checkbox', { name: 'Saturday' }).check();
  patch = page.waitForResponse(isProfile('PATCH'));
  await page.getByRole('button', { name: 'Save changes' }).click();
  response = await patch;
  expect(response.status()).toBe(200);
  expect(response.request().postDataJSON()).toEqual({ availableWeekdays: [1, 3, 6] });
  expect(await response.json()).toEqual({ timezone: 'Europe/Madrid', availableWeekdays: [1, 3, 6] });
  await expect(page.getByText('Your profile has been saved.')).toBeVisible();

  // 5. PostgreSQL (calicoach_e2e) guarda los días en orden y la zona nueva.
  const rows = await findUsers(email);
  expect(rows).toHaveLength(1);
  expect(rows[0]?.available_weekdays).toEqual([1, 3, 6]);
  expect(rows[0]?.timezone).toBe('Europe/Madrid');

  // 6. Tras recargar en /profile, la sesión se restaura y el perfil se lee de nuevo del servidor.
  const reread = page.waitForResponse(isProfile('GET'));
  await page.reload();
  expect((await reread).status()).toBe(200);
  for (const day of ['Monday', 'Wednesday', 'Saturday']) await expect(page.getByRole('checkbox', { name: day })).toBeChecked();
  for (const day of ['Tuesday', 'Thursday', 'Friday', 'Sunday']) await expect(page.getByRole('checkbox', { name: day })).not.toBeChecked();
  await expect(page.getByRole('combobox', { name: 'Time zone' })).toHaveValue('Europe/Madrid');

  // 7. Diseño adaptable: a 1023 px barra inferior; a 1024 px rail y contenido junto a él.
  await page.setViewportSize({ width: 1023, height: 768 });
  expect((await nav.boundingBox())?.width, 'bottom bar at 1023 px').toBe(1023);
  await expectNoHorizontalScroll(page);
  await page.setViewportSize({ width: 1024, height: 768 });
  const rail = await nav.boundingBox();
  const main = await page.getByRole('main').boundingBox();
  expect(rail?.x, 'rail at the left edge').toBe(0);
  expect(main?.x ?? 0, 'content next to the rail').toBeGreaterThanOrEqual((rail?.x ?? 0) + (rail?.width ?? 0));
  await expectNoHorizontalScroll(page);
  await expectTouchTargets(page);
  await page.setViewportSize({ width: 320, height: 640 });

  // 8. *Sign out* real desde *Profile*, sin diálogo: POST /api/auth/logout con CSRF y sin cuerpo → 204,
  //    la cookie se borra en el navegador y el servidor revoca el token (la cookie anterior ya no vale).
  await expect(page.getByRole('heading', { name: 'Profile' })).toBeVisible();
  const oldSession = (await context.cookies()).find((c) => c.name === 'session');
  expect(oldSession).toBeDefined();
  const loggedOut = page.waitForResponse(isAuth('/api/auth/logout'));
  await page.getByRole('button', { name: 'Sign out' }).click();
  const logout = await loggedOut;
  expect(logout.status()).toBe(204);
  expect(logout.request().headers()['x-csrf-protection']).toBe('1');
  expect(logout.request().postData()).toBeNull();
  expect(logout.headers()['cache-control']).toBe('no-store');
  // `headers()` omite `set-cookie`; `allHeaders()` lo incluye.
  expect((await logout.allHeaders())['set-cookie']).toMatch(/^session=;/);
  await expect(page).toHaveURL(/\/signin$/);
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toHaveCount(0);
  await expect(page.getByRole('checkbox')).toHaveCount(0);
  expect((await context.cookies()).find((c) => c.name === 'session')).toBeUndefined();
  const replayed = await request.get('/api/auth/me', { headers: { Cookie: `session=${oldSession?.value}` } });
  expect(replayed.status(), 'the old cookie is revoked on the server (API-09)').toBe(401);
  expect((await replayed.json()).error.code).toBe('UNAUTHENTICATED');
  await expectNoHorizontalScroll(page);
  await expectTouchTargets(page);

  //    Ni "atrás" ni recargar vuelven a mostrar contenido protegido.
  await page.goBack();
  await expect(page).toHaveURL(/\/signin$/);
  await expect(page.getByTestId('signed-in-as')).toHaveCount(0);
  const meBeforeReload = meRequests();
  await page.goto('/profile');
  await expect(page).toHaveURL(/\/signin$/);
  await expect(page.getByRole('heading', { name: 'Profile' })).toHaveCount(0);
  expect(meRequests(), 'the reload restores the session once').toBe(meBeforeReload + 1);

  // 9. *Sign in* real. Primero, una contraseña incorrecta y un email sin cuenta: el mismo 401
  //    INVALID_CREDENTIALS y el mismo mensaje genérico; después, las credenciales correctas.
  const attempts: { status: number; code: string; message: string; alert: string }[] = [];
  for (const [typed, password] of [
    [email, `${PASSWORD} wrong`],
    [uniqueEmail('Nobody').toLowerCase(), PASSWORD],
  ] as const) {
    await page.getByLabel('Email').fill(typed);
    await page.getByLabel('Password').fill(password);
    const failed = page.waitForResponse(isAuth('/api/auth/login'));
    await page.getByRole('button', { name: 'Sign in' }).click();
    const reply = await failed;
    const { error } = await reply.json();
    await expect(page.getByRole('alert')).toHaveText(GENERIC_LOGIN_ERROR);
    attempts.push({ status: reply.status(), code: error.code, message: error.message, alert: GENERIC_LOGIN_ERROR });
  }
  expect(attempts[0]).toEqual(attempts[1]);
  expect(attempts[0]).toMatchObject({ status: 401, code: 'INVALID_CREDENTIALS' });
  await expect(page).toHaveURL(/\/signin$/);

  await page.getByLabel('Email').fill(email.toUpperCase());
  await page.getByLabel('Password').fill(PASSWORD);
  const signedIn = page.waitForResponse(isAuth('/api/auth/login'));
  await page.getByRole('button', { name: 'Sign in' }).click();
  const loginReply = await signedIn;
  expect(loginReply.status()).toBe(200);
  expect(loginReply.request().headers()['x-csrf-protection']).toBe('1');
  const loginBody = await loginReply.json();
  expect(Object.keys(loginBody)).toEqual(['user']);
  expect(loginBody.user).toEqual({ id: expect.any(String), email, timezone: 'Europe/Madrid', availableWeekdays: [1, 3, 6] });
  const newSession = (await context.cookies()).find((c) => c.name === 'session');
  expect(newSession).toMatchObject({ httpOnly: true, sameSite: 'Lax', path: '/' });
  expect(JSON.stringify(loginBody)).not.toContain(newSession?.value ?? '<none>');
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByTestId('signed-in-as')).toHaveText(`You are signed in as ${email}.`);

  //    Las preferencias guardadas siguen ahí: GET /api/profile real con la sesión nueva.
  const afterLogin = page.waitForResponse(isProfile('GET'));
  await nav.getByRole('link', { name: 'Profile' }).click();
  const profileAgain = await afterLogin;
  expect(profileAgain.status()).toBe(200);
  expect(await profileAgain.json()).toEqual({ timezone: 'Europe/Madrid', availableWeekdays: [1, 3, 6] });
  for (const day of ['Monday', 'Wednesday', 'Saturday']) await expect(page.getByRole('checkbox', { name: day })).toBeChecked();
  await expect(page.getByRole('combobox', { name: 'Time zone' })).toHaveValue('Europe/Madrid');

  // 10. Caducidad durante el uso (D-7): se va a *Today*, se borra la cookie de sesión y se vuelve a
  //     *Profile* sin recargar. El backend responde 401 UNAUTHENTICATED a GET /api/profile y la SPA
  //     lleva a *Sign in* (D-3) sin volver a consultar /me ni mostrar el perfil.
  await nav.getByRole('link', { name: 'Today' }).click();
  await expect(page.getByTestId('signed-in-as')).toBeVisible();
  const meBefore = meRequests();
  await context.clearCookies({ name: 'session' });
  expect((await context.cookies()).find((c) => c.name === 'session')).toBeUndefined();
  const expired = page.waitForResponse(isProfile('GET'));
  await nav.getByRole('link', { name: 'Profile' }).click();
  const unauthorized = await expired;
  expect(unauthorized.status()).toBe(401);
  expect((await unauthorized.json()).error.code).toBe('UNAUTHENTICATED');
  await expect(page).toHaveURL(/\/signin$/);
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Profile' })).toHaveCount(0);
  await expect(page.getByRole('checkbox')).toHaveCount(0);
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toHaveCount(0);
  expect(meRequests(), 'no session restore replaces the protected request').toBe(meBefore);

  // 11. Un solo registro, 3 intentos de login y un logout; solo los 401 esperados, en orden; sin
  //     errores de consola ni violaciones de la CSP.
  expect(registrations()).toBe(1);
  expect(logins()).toBe(3);
  expect(logouts()).toBe(1);
  expect(problems.responses()).toEqual([ME_UNAUTHENTICATED, ME_UNAUTHENTICATED, LOGIN_INVALID, LOGIN_INVALID, PROFILE_UNAUTHENTICATED]);
  await problems.expectNoUnexpectedProblems();
});
