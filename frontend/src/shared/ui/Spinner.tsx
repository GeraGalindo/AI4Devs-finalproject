import type { ComponentPropsWithRef } from 'react';
import { classNames } from './classNames';
import './Spinner.css';

export type SpinnerProps = Omit<ComponentPropsWithRef<'p'>, 'role' | 'children'> & {
  /** Texto visible y anunciado, ya traducido (por ejemplo, "Loading…"). No hay texto por defecto. */
  label: string;
};

/**
 * Carga corta (DEV-039). `role="status"`: se anuncia de forma educada. El icono es decorativo y,
 * con `prefers-reduced-motion`, deja de girar (`global.css`).
 */
export function Spinner({ label, className, ...props }: SpinnerProps) {
  return (
    <p {...props} role="status" className={classNames('cc-spinner', className)}>
      <span className="cc-spinner__icon" aria-hidden="true" />
      {label}
    </p>
  );
}
