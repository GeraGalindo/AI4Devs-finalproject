import { Navigate, Outlet } from 'react-router';
import { useSession } from './session';
import { SessionStatus } from './SessionStatus';

/**
 * Rutas protegidas (DEV-006). El contenido con sesión solo se monta en `authenticated`:
 * - `loading` y `unavailable` → `SessionStatus` (carga, o error con reintento manual de `/me`);
 * - `unauthenticated` → *Sign in* (`/signin`, S-02; decisión D-3). También es el destino cuando la
 *   sesión caduca durante el uso (`useAuthenticatedRequest`) y tras *Sign out* (DEV-007).
 */
export function RequireSession() {
  const { state } = useSession();
  if (state.status === 'unauthenticated') return <Navigate to="/signin" replace />;
  if (state.status !== 'authenticated') return <SessionStatus />;
  return <Outlet />;
}
