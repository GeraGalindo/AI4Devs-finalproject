import { useId, useMemo, type Ref } from 'react';
import { useTranslation } from 'react-i18next';
import { TextField } from '../../shared/ui/TextField';
import { idList } from '../../shared/ui/classNames';
import { listTimeZones } from '../auth/timeZones';
import '../auth/TimeZoneField.css';

export interface TimezoneSelectProps {
  value: string;
  onChange(value: string): void;
  /** Error, ya traducido. */
  error?: string | undefined;
  ref?: Ref<HTMLSelectElement | HTMLInputElement>;
}

/**
 * Zona horaria del perfil (DEV-008; S-05, HU-07). Un `<select>` nativo con las zonas IANA del
 * navegador (`listTimeZones`, la misma lista que el registro), que siempre incluye la zona
 * guardada aunque el navegador no la ofrezca. Sin la lista, un campo de texto que se valida igual.
 * Las zonas IANA son valores del contrato: no se traducen.
 */
export function TimezoneSelect({ value, onChange, error, ref }: TimezoneSelectProps) {
  const { t } = useTranslation('profile');
  const id = useId();
  const zones = useMemo(() => listTimeZones(), []);
  const options = useMemo(
    () => (zones && value !== '' && !zones.includes(value) ? [value, ...zones] : zones),
    [zones, value],
  );

  if (!options) {
    return (
      <TextField
        ref={ref as Ref<HTMLInputElement>}
        label={t('timezone.label')}
        hint={t('timezone.manualHint')}
        error={error}
        name="timezone"
        autoComplete="off"
        spellCheck={false}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    );
  }

  const hintId = `${id}-hint`;
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div className="cc-field">
      <label className="cc-field__label" htmlFor={id}>
        {t('timezone.label')}
      </label>
      <p className="cc-field__hint" id={hintId}>
        {t('timezone.hint')}
      </p>
      <select
        ref={ref as Ref<HTMLSelectElement>}
        id={id}
        name="timezone"
        className="cc-select"
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={idList(hintId, errorId)}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((zone) => (
          <option key={zone} value={zone}>
            {zone}
          </option>
        ))}
      </select>
      {error && (
        <p className="cc-field__error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}
