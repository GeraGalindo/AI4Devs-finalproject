import { useTranslation } from 'react-i18next';
import { Card } from '../../shared/ui/Card';
import { useSession } from './session';
import './AuthPage.css';

/**
 * `/`, pestaña *Today* (DEV-007, parcial; DEV-006). Va dentro de `RequireSession` y del
 * `AppShell`: solo se monta con sesión. Muestra una vista **provisional** con el email hasta que
 * exista *Today* (S-06): es una excepción temporal, aprobada por el autor (P1), a la regla de
 * `docs/design-system.md` §9 contra los marcadores de posición.
 */
export function HomeRoute() {
  const { t } = useTranslation(['common', 'auth']);
  const { state } = useSession();
  if (state.status !== 'authenticated') return null;

  return (
    <Card className="cc-auth-page__card">
      <h1 className="cc-auth-page__title">{t('common:appName')}</h1>
      <p data-testid="signed-in-as">{t('auth:session.signedInAs', { email: state.user.email })}</p>
    </Card>
  );
}
