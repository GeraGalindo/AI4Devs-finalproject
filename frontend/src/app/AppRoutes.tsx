import { useTranslation } from 'react-i18next';
import { Navigate, Outlet, Route, Routes, useMatch } from 'react-router';
import { HomeRoute } from '../features/auth/HomeRoute';
import { RequireSession } from '../features/auth/RequireSession';
import { SessionBoundary } from '../features/auth/SessionBoundary';
import { SignInRoute } from '../features/auth/SignInRoute';
import { signOutBlocksWrites, useSignOut } from '../features/auth/session';
import { SignOutSection } from '../features/auth/SignOutSection';
import { SignUpRoute } from '../features/auth/SignUpRoute';
import { DiagnosticsPage } from '../features/diagnostics/DiagnosticsPage';
import { ProfilePage } from '../features/profile/ProfilePage';
import { AppShell } from '../shared/ui/AppShell';
import { BottomNav } from '../shared/ui/BottomNav';
import { TopBar } from '../shared/ui/TopBar';

/** Icono de *Today* (decorativo): un calendario. */
function TodayIcon() {
  return (
    <svg viewBox="0 0 20 20" focusable="false">
      <rect x="2.75" y="4" width="14.5" height="13.25" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2.75 8h14.5 M6.5 2.5v3 M13.5 2.5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Icono de *Profile* (decorativo): una persona. */
function ProfileIcon() {
  return (
    <svg viewBox="0 0 20 20" focusable="false">
      <circle cx="10" cy="6.5" r="3.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3.5 17.25c.75-3.25 3.5-5 6.5-5s5.75 1.75 6.5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Estructura de las pantallas con sesión (DEV-006 y DEV-039). Navegación progresiva (D-2): solo
 * aparecen las pestañas con una pantalla real: *Today* (la vista provisional P1) y, desde DEV-008,
 * *Profile*; *Program* y *Progress* llegarán con sus pantallas. El orden final sigue siendo
 * Today · Program · Progress · Profile (`docs/design-system.md` §4).
 */
function AuthenticatedLayout() {
  const { t } = useTranslation('common');
  const onProfile = useMatch('/profile') !== null;
  const items = [
    { to: '/', label: t('nav.today'), icon: <TodayIcon /> },
    { to: '/profile', label: t('nav.profile'), icon: <ProfileIcon /> },
  ];
  return (
    <AppShell
      topBar={<TopBar title={onProfile ? t('nav.profile') : t('nav.today')} />}
      navigation={<BottomNav label={t('nav.label')} items={items} />}
    >
      <Outlet />
    </AppShell>
  );
}

/**
 * `/profile` (S-04 y S-05): el perfil (DEV-008) y *Sign out* (DEV-007). *Sign out* va fuera de
 * `ProfilePage` para estar disponible también si el perfil no carga. El guardado se bloquea mientras
 * el cierre está en curso o sin confirmar; ese estado es de `SessionProvider` (D-22), así que se
 * conserva al navegar.
 */
function ProfileRoute() {
  const { state } = useSignOut();
  return (
    <div className="cc-profile-route">
      <ProfilePage saveLocked={signOutBlocksWrites(state)} />
      <SignOutSection />
    </div>
  );
}

/**
 * Rutas de la SPA (DEV-006, DEV-007 y DEV-008):
 * - `/diagnostics`: la vista técnica de DEV-001, fuera de la sesión (no consulta `/api/auth/me`);
 * - dentro de `SessionBoundary` (restaura la sesión con `/me`):
 *   - `/signin` y `/signup`, fuera de la estructura con sesión: con sesión llevan a `/`;
 *   - las rutas protegidas (`RequireSession` y `AuthenticatedLayout`): `/`, que muestra la vista
 *     provisional hasta *Today* (S-06), y `/profile` (S-04 y S-05). Sin sesión, si caduca durante
 *     el uso o tras *Sign out*, → `/signin` (D-3);
 * - cualquier otra ruta: a `/`.
 */
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/diagnostics" element={<DiagnosticsPage />} />
      <Route element={<SessionBoundary />}>
        <Route path="/signin" element={<SignInRoute />} />
        <Route path="/signup" element={<SignUpRoute />} />
        <Route element={<RequireSession />}>
          <Route element={<AuthenticatedLayout />}>
            <Route path="/" element={<HomeRoute />} />
            <Route path="/profile" element={<ProfileRoute />} />
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
