import { Navigate } from 'react-router';
import { useSession } from './session';
import { SessionStatus } from './SessionStatus';
import { SignInPage } from './SignInPage';

/** `/signin` (DEV-007, S-02): con sesión → `/`; sin sesión, el formulario; si no, carga o reintento. */
export function SignInRoute() {
  const { state } = useSession();
  if (state.status === 'authenticated') return <Navigate to="/" replace />;
  if (state.status === 'unauthenticated') return <SignInPage />;
  return <SessionStatus />;
}
