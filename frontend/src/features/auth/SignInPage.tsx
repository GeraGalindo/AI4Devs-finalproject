import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router';
import { translateErrorCode } from '../../i18n/errors';
import { ApiError } from '../../shared/api/client';
import { Button } from '../../shared/ui/Button';
import { Card } from '../../shared/ui/Card';
import { InlineAlert } from '../../shared/ui/InlineAlert';
import { TextField } from '../../shared/ui/TextField';
import { getMe, login } from './api';
import { isSessionExpiry, useSession } from './session';
import { signInPasswordProblem } from './signInValidation';
import { emailProblem } from './signUpValidation';
import type { PublicUser } from './types';
import './AuthPage.css';

type Field = 'email' | 'password';
type FieldErrors = Partial<Record<Field, string>>;
type FormError = { kind: 'fields' } | { kind: 'text'; message: string } | { kind: 'uncertain' };

const FIELD_ORDER: Field[] = ['email', 'password'];

/**
 * S-02, inicio de sesión (DEV-007; HU-05, criterios 1 y 2). Mismo patrón que el registro (S-01):
 * - textos de `auth.json`; los errores de la API con `translateErrorCode`, nunca `error.message`;
 * - `401 INVALID_CREDENTIALS` muestra el mismo mensaje genérico tanto si el email no existe como si
 *   la contraseña es incorrecta, sin marcar ningún campo. No es una caducidad de la sesión: esta
 *   petición no pasa por `useAuthenticatedRequest`;
 * - un envío en curso bloquea cualquier otro (`useRef`, además del `loading` del botón);
 * - tras un fallo de red o una respuesta no válida se consulta `GET /api/auth/me` (A3). Nunca se
 *   repite el inicio de sesión automáticamente.
 */
export function SignInPage() {
  const { t, i18n } = useTranslation(['auth', 'errors']);
  const { signedIn } = useSession();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<FormError | undefined>();
  const [busy, setBusy] = useState(false);

  const inFlight = useRef(false);
  const controller = useRef<AbortController | null>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const [focusTarget, setFocusTarget] = useState<{ field: Field } | undefined>();

  useEffect(() => () => controller.current?.abort(), []);
  useEffect(() => {
    if (!focusTarget) return;
    ({ email: emailRef, password: passwordRef })[focusTarget.field].current?.focus();
  }, [focusTarget]);

  function localErrors(): FieldErrors {
    const errors: FieldErrors = {};
    const emailIssue = emailProblem(email);
    if (emailIssue) errors.email = t(`auth:signIn.email.${emailIssue}`);
    const passwordIssue = signInPasswordProblem(password);
    if (passwordIssue) errors.password = t(`auth:signIn.password.${passwordIssue}`);
    return errors;
  }

  function showFieldErrors(errors: FieldErrors) {
    setFieldErrors(errors);
    setFormError({ kind: 'fields' });
    const first = FIELD_ORDER.find((field) => errors[field]);
    if (first) setFocusTarget({ field: first });
  }

  function complete(user: PublicUser) {
    signedIn(user);
    navigate('/', { replace: true });
  }

  async function run(task: (signal: AbortSignal) => Promise<void>) {
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    const current = new AbortController();
    controller.current = current;
    try {
      await task(current.signal);
    } finally {
      if (!current.signal.aborted) {
        inFlight.current = false;
        setBusy(false);
      }
    }
  }

  /** Tras un fallo de red o una respuesta no válida: ¿se inició la sesión? Nunca repite el login. */
  async function checkSession(signal: AbortSignal) {
    try {
      complete(await getMe(signal));
    } catch (err) {
      if (signal.aborted) return;
      setFormError(isSessionExpiry(err) ? { kind: 'text', message: t('auth:signIn.notSignedIn') } : { kind: 'uncertain' });
    }
  }

  function apiErrorFor(err: ApiError): void {
    if (err.code === 'VALIDATION_ERROR' && err.invalidFields?.length) {
      const errors: FieldErrors = {};
      if (err.invalidFields.includes('email')) errors.email = t('auth:signIn.email.invalid');
      if (err.invalidFields.includes('password')) {
        errors.password = t(`auth:signIn.password.${signInPasswordProblem(password) ?? 'tooLong'}`);
      }
      if (Object.keys(errors).length > 0) return showFieldErrors(errors);
    }
    if (err.code === 'RATE_LIMITED' && err.retryAfterSeconds !== undefined) {
      const count = Math.max(1, Math.ceil(err.retryAfterSeconds / 60));
      return setFormError({ kind: 'text', message: t('auth:signIn.rateLimited', { count }) });
    }
    setFormError({ kind: 'text', message: translateErrorCode(i18n, err.code) });
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const errors = localErrors();
    if (Object.keys(errors).length > 0) return showFieldErrors(errors);

    setFieldErrors({});
    setFormError(undefined);
    void run(async (signal) => {
      try {
        complete(await login({ email, password }, signal));
      } catch (err) {
        if (signal.aborted) return;
        const error = err instanceof ApiError ? err : new ApiError('invalid-response');
        if (error.kind === 'aborted') return;
        if (error.kind === 'network' || error.kind === 'invalid-response') return checkSession(signal);
        apiErrorFor(error);
      }
    });
  }

  function onCheckAgain() {
    void run(async (signal) => {
      setFormError(undefined);
      await checkSession(signal);
    });
  }

  return (
    <main className="cc-auth-page">
      <Card className="cc-auth-page__card">
        <h1 className="cc-auth-page__title">{t('auth:signIn.title')}</h1>
        <p className="cc-auth-page__intro">{t('auth:signIn.intro')}</p>
        <form className="cc-auth-form" noValidate onSubmit={onSubmit}>
          {formError && (
            <InlineAlert tone="error">
              {formError.kind === 'fields' && t('auth:signIn.errorSummary')}
              {formError.kind === 'text' && formError.message}
              {formError.kind === 'uncertain' && (
                <>
                  <p>{t('auth:signIn.uncertain')}</p>
                  <Button variant="secondary" loading={busy} onClick={onCheckAgain}>
                    {t('auth:signIn.checkAgain')}
                  </Button>
                </>
              )}
            </InlineAlert>
          )}
          <TextField
            ref={emailRef}
            label={t('auth:signIn.email.label')}
            error={fieldErrors.email}
            type="email"
            name="email"
            autoComplete="username"
            inputMode="email"
            autoCapitalize="none"
            spellCheck={false}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            ref={passwordRef}
            label={t('auth:signIn.password.label')}
            error={fieldErrors.password}
            type="password"
            name="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button type="submit" className="cc-auth-form__submit" loading={busy}>
            {t('auth:signIn.submit')}
          </Button>
        </form>
        <p className="cc-auth-page__switch">
          {t('auth:signIn.noAccount')}{' '}
          <Link className="cc-auth-page__link" to="/signup">
            {t('auth:signIn.toSignUp')}
          </Link>
        </p>
      </Card>
    </main>
  );
}
