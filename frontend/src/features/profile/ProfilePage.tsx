import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { translateErrorCode } from '../../i18n/errors';
import { ApiError } from '../../shared/api/client';
import { Button } from '../../shared/ui/Button';
import { Card } from '../../shared/ui/Card';
import { ErrorState } from '../../shared/ui/ErrorState';
import { InlineAlert } from '../../shared/ui/InlineAlert';
import { Spinner } from '../../shared/ui/Spinner';
import { isSessionExpiry, useAuthenticatedRequest } from '../auth/session';
import { getProfile, updateProfile, type Profile, type ProfileChanges } from './api';
import {
  canonicalWeekdays,
  changesFrom,
  draftFrom,
  profileIncludes,
  timezoneProblem,
  weekdaysProblem,
  type ProfileDraft,
} from './profileForm';
import { TimezoneSelect } from './TimezoneSelect';
import { WeekdaySelector } from './WeekdaySelector';
import './ProfilePage.css';

type Field = 'weekdays' | 'timezone';
type FieldErrors = Partial<Record<Field, string>>;
const FIELD_ORDER: Field[] = ['weekdays', 'timezone'];

type Load = { status: 'loading' } | { status: 'failed'; error: ApiError } | { status: 'ready'; confirmed: Profile };

/** Resultado del último guardado. `uncertain` bloquea otro guardado hasta conciliar con `GET`. */
type Outcome =
  | { kind: 'saved' }
  | { kind: 'noChanges' }
  | { kind: 'fields' }
  | { kind: 'text'; message: string }
  | { kind: 'uncertain'; pending: ProfileChanges; submitted: ProfileDraft; checkFailed: boolean }
  | { kind: 'reconciledSaved' }
  | { kind: 'reconciledNotSaved' };

const toApiError = (err: unknown) => (err instanceof ApiError ? err : new ApiError('invalid-response'));

/** Una escritura cuyo resultado no se conoce: puede haberse aplicado o no. */
const isUncertainWrite = (err: ApiError) =>
  err.kind === 'network' || err.kind === 'invalid-response' || (err.kind === 'http' && (err.status ?? 0) >= 500);

const sameDraft = (a: ProfileDraft, b: ProfileDraft) =>
  a.timezone === b.timezone && a.availableWeekdays.join() === b.availableWeekdays.join();

/** Los mismos días, sin importar el orden. */
const sameWeekdays = (a: readonly number[], b: readonly number[]) =>
  canonicalWeekdays(a).join() === canonicalWeekdays(b).join();

/**
 * El borrador tras un guardado correcto. Los controles siguen activos mientras el `PATCH` está en
 * curso: cada campo que no ha cambiado desde el envío pasa al valor canónico del servidor, y los
 * que el usuario ha cambiado mientras tanto se conservan para el siguiente guardado.
 */
function settledDraft(current: ProfileDraft, submitted: ProfileDraft, saved: Profile): ProfileDraft {
  const server = draftFrom(saved);
  return {
    availableWeekdays: sameWeekdays(current.availableWeekdays, submitted.availableWeekdays)
      ? server.availableWeekdays
      : current.availableWeekdays,
    timezone: current.timezone === submitted.timezone ? server.timezone : current.timezone,
  };
}

/**
 * S-04 y S-05, perfil (DEV-008; HU-06 y HU-07): días de entrenamiento y zona horaria.
 * - El perfil confirmado (la última respuesta del servidor) y el borrador van por separado. El
 *   `PATCH` solo lleva los campos que cambian, y lo que se muestra al guardar es la respuesta.
 * - Las dos peticiones pasan por `useAuthenticatedRequest` (DEV-006): un `401 UNAUTHENTICATED` lleva
 *   a la pantalla de acceso. Ningún otro error cierra la sesión.
 * - Un guardado en curso bloquea cualquier otro (`useRef`, además del `loading` del botón). Si el
 *   resultado de un guardado no se conoce (red, `5xx` o una respuesta no válida), **no se repite**:
 *   se consulta el perfil guardado antes de permitir otro guardado.
 * - Una respuesta que llega tarde (tras desmontar o tras otra operación) se descarta.
 * - Lo que el usuario cambia mientras un guardado está en curso no se pierde cuando este termina
 *   (`settledDraft`), y el aviso de guardado solo se ve si no queda nada sin guardar.
 * - Con un programa activo, `409 AVAILABILITY_LOCKED` se muestra junto a los días (D-5). El selector
 *   desactivado y el aviso de la zona llegan con DEV-017.
 * - `saveLocked` (DEV-007): mientras *Sign out* está en curso o sin confirmar, no se puede guardar.
 *   Solo bloquea el envío; no cambia el borrador ni la conciliación.
 */
export function ProfilePage({ saveLocked = false }: { saveLocked?: boolean } = {}) {
  const { t, i18n } = useTranslation(['profile', 'common', 'errors']);
  const authenticated = useAuthenticatedRequest();

  const [load, setLoad] = useState<Load>({ status: 'loading' });
  const [draft, setDraft] = useState<ProfileDraft>({ availableWeekdays: [], timezone: '' });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [outcome, setOutcome] = useState<Outcome | undefined>();
  const [busy, setBusy] = useState(false);

  /** Cambia con cada operación y al desmontar: una respuesta de una operación anterior no se aplica. */
  const generation = useRef(0);
  const controller = useRef<AbortController | null>(null);
  const inFlight = useRef(false);
  const weekdaysRef = useRef<HTMLInputElement>(null);
  const timezoneRef = useRef<HTMLSelectElement | HTMLInputElement>(null);
  const [focusTarget, setFocusTarget] = useState<{ field: Field } | undefined>();

  /** Empieza una operación: invalida las anteriores y devuelve su señal y su comprobación de vigencia. */
  const begin = useCallback(() => {
    const op = ++generation.current;
    controller.current?.abort();
    const current = new AbortController();
    controller.current = current;
    return { signal: current.signal, isCurrent: () => op === generation.current && !current.signal.aborted };
  }, []);

  /** Lee el perfil. No cambia el estado hasta que llega la respuesta (el inicial ya es `loading`). */
  const fetchProfile = useCallback(() => {
    const { signal, isCurrent } = begin();
    authenticated(() => getProfile(signal)).then(
      (profile) => {
        if (!isCurrent()) return;
        setLoad({ status: 'ready', confirmed: profile });
        setDraft(draftFrom(profile));
      },
      (err: unknown) => {
        if (!isCurrent() || isSessionExpiry(err)) return;
        setLoad({ status: 'failed', error: toApiError(err) });
      },
    );
  }, [authenticated, begin]);

  useEffect(() => {
    fetchProfile();
    return () => {
      generation.current += 1;
      controller.current?.abort();
    };
  }, [fetchProfile]);

  /** Reintento manual de la lectura (CT-02): solo se ofrece si la carga falló. */
  function retryLoad() {
    setLoad({ status: 'loading' });
    fetchProfile();
  }

  useEffect(() => {
    if (!focusTarget) return;
    const target = { weekdays: weekdaysRef, timezone: timezoneRef }[focusTarget.field];
    target.current?.focus();
  }, [focusTarget]);

  /** Una sola escritura o conciliación a la vez. */
  async function run(task: (signal: AbortSignal, isCurrent: () => boolean) => Promise<void>) {
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    const { signal, isCurrent } = begin();
    try {
      await task(signal, isCurrent);
    } finally {
      if (isCurrent()) {
        inFlight.current = false;
        setBusy(false);
      }
    }
  }

  function showFieldErrors(errors: FieldErrors, summary: Outcome = { kind: 'fields' }) {
    setFieldErrors(errors);
    setOutcome(summary);
    const first = FIELD_ORDER.find((field) => errors[field]);
    if (first) setFocusTarget({ field: first });
  }

  function edit(next: ProfileDraft) {
    setDraft(next);
    // Un aviso ya resuelto deja de valer al editar; la duda de un guardado, no.
    if (outcome && outcome.kind !== 'uncertain') setOutcome(undefined);
  }

  function saveFailed(err: ApiError, changes: ProfileChanges, submitted: ProfileDraft) {
    if (err.kind === 'aborted') return;
    if (isUncertainWrite(err)) {
      setFieldErrors({});
      return setOutcome({ kind: 'uncertain', pending: changes, submitted, checkFailed: false });
    }
    if (err.code === 'VALIDATION_ERROR' && err.invalidFields?.length) {
      const errors: FieldErrors = {};
      if (err.invalidFields.includes('availableWeekdays')) errors.weekdays = t('profile:weekdays.invalid');
      if (err.invalidFields.includes('timezone')) errors.timezone = t('profile:timezone.invalid');
      if (Object.keys(errors).length > 0) return showFieldErrors(errors);
    }
    if (err.code === 'AVAILABILITY_LOCKED') {
      const message = translateErrorCode(i18n, err.code);
      return showFieldErrors({ weekdays: message }, { kind: 'text', message });
    }
    setFieldErrors({});
    setOutcome({ kind: 'text', message: translateErrorCode(i18n, err.code) });
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saveLocked || inFlight.current || load.status !== 'ready' || outcome?.kind === 'uncertain') return;

    const changes = changesFrom(draft, load.confirmed);
    const errors: FieldErrors = {};
    if (changes.availableWeekdays) {
      const problem = weekdaysProblem(changes.availableWeekdays);
      if (problem) errors.weekdays = t(`profile:weekdays.${problem}`);
    }
    if (changes.timezone !== undefined) {
      const problem = timezoneProblem(changes.timezone);
      if (problem) errors.timezone = t(`profile:timezone.${problem}`);
    }
    if (Object.keys(errors).length > 0) return showFieldErrors(errors);
    setFieldErrors({});
    if (Object.keys(changes).length === 0) return setOutcome({ kind: 'noChanges' });

    const submitted = draft;
    setOutcome(undefined);
    void run(async (signal, isCurrent) => {
      try {
        const saved = await authenticated(() => updateProfile(changes, signal));
        if (!isCurrent()) return;
        setLoad({ status: 'ready', confirmed: saved });
        setDraft((current) => settledDraft(current, submitted, saved));
        setOutcome({ kind: 'saved' });
      } catch (err) {
        if (!isCurrent() || isSessionExpiry(err)) return;
        saveFailed(toApiError(err), changes, submitted);
      }
    });
  }

  /** Tras un guardado dudoso: ¿se aplicó? Solo lee; nunca repite el `PATCH`. */
  function onCheckSaved() {
    if (outcome?.kind !== 'uncertain') return;
    const { pending, submitted } = outcome;
    void run(async (signal, isCurrent) => {
      try {
        const server = await authenticated(() => getProfile(signal));
        if (!isCurrent()) return;
        setLoad({ status: 'ready', confirmed: server });
        if (profileIncludes(server, pending)) {
          // Si el usuario no ha seguido editando, el borrador pasa a ser lo guardado.
          setDraft((current) => (sameDraft(current, submitted) ? draftFrom(server) : current));
          setOutcome({ kind: 'reconciledSaved' });
        } else {
          setOutcome({ kind: 'reconciledNotSaved' });
        }
      } catch (err) {
        if (!isCurrent() || isSessionExpiry(err)) return;
        if (toApiError(err).kind === 'aborted') return;
        setOutcome({ kind: 'uncertain', pending, submitted, checkFailed: true });
      }
    });
  }

  if (load.status === 'loading') return <Spinner label={t('common:status.loading')} />;
  if (load.status === 'failed') {
    return (
      <ErrorState
        message={translateErrorCode(i18n, load.error.code)}
        onRetry={retryLoad}
        retryLabel={t('common:actions.retry')}
      />
    );
  }

  const uncertain = outcome?.kind === 'uncertain';
  // Con cambios hechos durante el guardado, el aviso no se muestra: no se han guardado.
  const unsaved = Object.keys(changesFrom(draft, load.confirmed)).length > 0;
  return (
    <Card className="cc-profile">
      <h1 className="cc-profile__title">{t('profile:title')}</h1>
      <p className="cc-profile__intro">{t('profile:intro')}</p>
      {load.confirmed.availableWeekdays === null && <InlineAlert tone="info">{t('profile:weekdays.notSet')}</InlineAlert>}
      <form className="cc-profile__form" noValidate onSubmit={onSubmit}>
        {outcome?.kind === 'saved' && !unsaved && <InlineAlert tone="info">{t('profile:saved')}</InlineAlert>}
        {outcome?.kind === 'noChanges' && <InlineAlert tone="info">{t('profile:noChanges')}</InlineAlert>}
        {outcome?.kind === 'reconciledSaved' && <InlineAlert tone="info">{t('profile:reconciledSaved')}</InlineAlert>}
        {outcome?.kind === 'reconciledNotSaved' && (
          <InlineAlert tone="error">{t('profile:reconciledNotSaved')}</InlineAlert>
        )}
        {outcome?.kind === 'fields' && <InlineAlert tone="error">{t('profile:errorSummary')}</InlineAlert>}
        {outcome?.kind === 'text' && <InlineAlert tone="error">{outcome.message}</InlineAlert>}
        {outcome?.kind === 'uncertain' && (
          <InlineAlert tone="error">
            <p>{t(outcome.checkFailed ? 'profile:reconcileFailed' : 'profile:uncertain')}</p>
            <Button variant="secondary" loading={busy} onClick={onCheckSaved}>
              {t('profile:checkSaved')}
            </Button>
          </InlineAlert>
        )}
        <WeekdaySelector
          ref={weekdaysRef}
          value={draft.availableWeekdays}
          onChange={(availableWeekdays) => edit({ ...draft, availableWeekdays })}
          error={fieldErrors.weekdays}
        />
        <TimezoneSelect
          ref={timezoneRef}
          value={draft.timezone}
          onChange={(timezone) => edit({ ...draft, timezone })}
          error={fieldErrors.timezone}
        />
        <Button type="submit" className="cc-profile__submit" loading={busy} disabled={uncertain || saveLocked}>
          {t('profile:save')}
        </Button>
      </form>
    </Card>
  );
}
