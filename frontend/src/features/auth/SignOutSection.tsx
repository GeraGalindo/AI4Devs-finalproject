import { useTranslation } from 'react-i18next';
import { translateErrorCode } from '../../i18n/errors';
import { Button } from '../../shared/ui/Button';
import { InlineAlert } from '../../shared/ui/InlineAlert';
import { useSignOut } from './session';
import './AuthPage.css';

/**
 * *Sign out* en S-05 (DEV-007; HU-05, criterio 3), sin diálogo de confirmación. Solo muestra y
 * dispara el cierre: la operación entera es de `SessionProvider` (D-22), así que sobrevive a la
 * navegación y a que este componente se desmonte.
 * - `POST /api/auth/logout` (CSRF del cliente HTTP, sin cuerpo): con `204` el servidor revoca todas
 *   las sesiones y borra la cookie; la sesión pasa a `unauthenticated` y `RequireSession` lleva a
 *   *Sign in*. Un `401 UNAUTHENTICATED` también significa que ya no hay sesión.
 * - Un solo envío, también tras volver a la pantalla: la guarda síncrona está en el proveedor.
 *   Nunca se repite automáticamente.
 * - Si el resultado no se conoce (red, `5xx` o respuesta no válida), se consulta una vez
 *   `GET /api/auth/me` (D-18): `401` → sesión cerrada; `200` → sigue abierta y se avisa; si `/me`
 *   también falla, se avisa de que no se ha podido confirmar. En los dos avisos el usuario puede
 *   volver a pulsar *Sign out* (`logout` es idempotente).
 * - Mientras el cierre está en curso o sin confirmar, `/profile` bloquea *Save* (`signOutBlocksWrites`).
 */
export function SignOutSection() {
  const { t, i18n } = useTranslation(['auth', 'errors']);
  const { state, signOut } = useSignOut();
  const failure = state.kind === 'idle' ? state.failure : undefined;
  const message =
    failure?.reason === 'stillSignedIn'
      ? t('auth:signOut.failed')
      : failure?.reason === 'rejected'
        ? translateErrorCode(i18n, failure.code)
        : state.kind === 'uncertain'
          ? t('auth:signOut.uncertain')
          : undefined;

  return (
    <section className="cc-sign-out">
      {message !== undefined && <InlineAlert tone="error">{message}</InlineAlert>}
      <Button variant="secondary" className="cc-sign-out__button" loading={state.kind === 'pending'} onClick={signOut}>
        {t('auth:signOut.submit')}
      </Button>
    </section>
  );
}
