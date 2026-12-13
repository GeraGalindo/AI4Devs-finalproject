import { useTranslation } from 'react-i18next';
import { Card } from '../../shared/ui/Card';
import { ErrorState } from '../../shared/ui/ErrorState';
import { Spinner } from '../../shared/ui/Spinner';
import { useSession } from './session';
import './AuthPage.css';

/**
 * Mientras se consulta la sesión (`Spinner`), o si no se ha podido comprobar (`unavailable`:
 * `503`, red, respuesta no válida…), con `ErrorState` y reintento manual. `GET /api/auth/me` es
 * una lectura: repetirla es seguro. `unavailable` no es "sin sesión".
 */
export function SessionStatus() {
  const { t } = useTranslation(['common', 'auth']);
  const { state, restore } = useSession();

  return (
    <main className="cc-auth-page">
      <Card className="cc-auth-page__card">
        {state.status === 'unavailable' ? (
          <ErrorState message={t('auth:session.unavailable')} onRetry={restore} retryLabel={t('common:actions.retry')} />
        ) : (
          <Spinner label={t('common:status.loading')} />
        )}
      </Card>
    </main>
  );
}
