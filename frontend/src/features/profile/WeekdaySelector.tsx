import { useId, type Ref } from 'react';
import { useTranslation } from 'react-i18next';
import { idList } from '../../shared/ui/classNames';
import { toggleWeekday, WEEKDAY_ORDER, type Weekday } from './profileForm';
import './WeekdaySelector.css';

const DAY_KEYS = {
  1: 'weekdays.days.monday',
  2: 'weekdays.days.tuesday',
  3: 'weekdays.days.wednesday',
  4: 'weekdays.days.thursday',
  5: 'weekdays.days.friday',
  6: 'weekdays.days.saturday',
  0: 'weekdays.days.sunday',
} as const satisfies Record<Weekday, string>;

export interface WeekdaySelectorProps {
  /** Días elegidos (0 = domingo), en cualquier orden. */
  value: readonly number[];
  onChange(value: number[]): void;
  /** Error, ya traducido. */
  error?: string | undefined;
  disabled?: boolean;
  /** Primera casilla, para llevar el foco ahí tras un error. */
  ref?: Ref<HTMLInputElement>;
}

/**
 * Selector de días de entrenamiento (DEV-008; S-04, HU-06). Un grupo de casillas nativas, de
 * lunes a domingo, con los valores del contrato (1–6 y 0). No impide marcar 1 o 7 días: el
 * formulario avisa al guardar, como el backend. Con un programa activo irá desactivado
 * (`disabled`, DEV-017).
 */
export function WeekdaySelector({ value, onChange, error, disabled, ref }: WeekdaySelectorProps) {
  const { t } = useTranslation('profile');
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <fieldset className="cc-weekdays" aria-describedby={idList(hintId, errorId)} aria-invalid={error ? true : undefined}>
      <legend className="cc-field__label">{t('weekdays.legend')}</legend>
      <p className="cc-field__hint" id={hintId}>
        {t('weekdays.hint')}
      </p>
      <div className="cc-weekdays__options">
        {WEEKDAY_ORDER.map((day, index) => (
          <label key={day} className="cc-weekdays__option">
            <input
              ref={index === 0 ? ref : undefined}
              type="checkbox"
              name="availableWeekdays"
              value={day}
              className="cc-weekdays__input"
              checked={value.includes(day)}
              disabled={disabled}
              onChange={() => onChange(toggleWeekday(value, day))}
            />
            <span>{t(DAY_KEYS[day])}</span>
          </label>
        ))}
      </div>
      {error && (
        <p className="cc-field__error" id={errorId}>
          {error}
        </p>
      )}
    </fieldset>
  );
}
