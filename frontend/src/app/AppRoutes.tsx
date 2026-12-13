import { useTranslation } from 'react-i18next';
import { Navigate, Outlet, Route, Routes } from 'react-router';
import { HomeRoute } from '../features/auth/HomeRoute';
import { RequireSession } from '../features/auth/RequireSession';
import { SessionBoundary } from '../features/auth/SessionBoundary';
import { SignUpRoute } from '../features/auth/SignUpRoute';
import { DiagnosticsPage } from '../features/diagnostics/DiagnosticsPage';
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

/**
 * Estructura de las pantallas con sesión (DEV-006 y DEV-039). Navegación progresiva (D-2): solo
 * aparecen las pestañas con una pantalla real. Hoy, *Today* (la vista provisional P1); *Profile*
 * llega con DEV-008 y *Program* y *Progress* con sus pantallas. El orden final sigue siendo
 * Today · Program · Progress · Profile (`docs/design-system.md` §4).
 */
function AuthenticatedLayout() {
  const { t } = useTranslation('common');
  const items = [{ to: '/', label: t('nav.today'), icon: <TodayIcon /> }];
  return (
    <AppShell topBar={<TopBar title={t('nav.today')} />} navigation={<BottomNav label={t('nav.label')} items={items} />}>
      <Outlet />
    </AppShell>
  );
}

/**
 * Rutas de la SPA (DEV-006 y DEV-007, parciales):
 * - `/diagnostics`: la vista técnica de DEV-001, fuera de la sesión (no consulta `/api/auth/me`);
 * - dentro de `SessionBoundary` (restaura la sesión con `/me`):
 *   - `/signup`, fuera de la estructura con sesión: con sesión lleva a `/`;
 *   - las rutas protegidas (`RequireSession` y `AuthenticatedLayout`): `/`, que muestra la vista
 *     provisional hasta *Today* (S-06). Sin sesión, o si caduca durante el uso, → `/signup`;
 * - cualquier otra ruta: a `/`.
 */
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/diagnostics" element={<DiagnosticsPage />} />
      <Route element={<SessionBoundary />}>
        <Route path="/signup" element={<SignUpRoute />} />
        <Route element={<RequireSession />}>
          <Route element={<AuthenticatedLayout />}>
            <Route path="/" element={<HomeRoute />} />
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
