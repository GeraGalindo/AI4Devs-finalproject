import type { ComponentPropsWithRef } from 'react';
import { Button } from './Button';
import { classNames } from './classNames';
import { InlineAlert } from './InlineAlert';
import './ErrorState.css';

export type ErrorStateProps = Omit<ComponentPropsWithRef<'div'>, 'children'> & {
  /** Mensaje, ya traducido: según `error.code`, nunca el `message` del servidor. */
  message: string;
  /**
   * Reintento manual. Solo para errores reintentables de una **lectura** (`503`, red…): una
   * escritura ambigua no se repite desde aquí (CT-05). Sin `onRetry` no hay botón.
   */
  onRetry?: () => void;
  /** Texto del botón, ya traducido. Obligatorio si hay `onRetry`. */
  retryLabel?: string;
};

/** Fallo al cargar (DEV-039; CT-02). El error se anuncia (`role="alert"` de `InlineAlert`). */
export function ErrorState({ message, onRetry, retryLabel, className, ...props }: ErrorStateProps) {
  return (
    <div {...props} className={classNames('cc-error-state', className)}>
      <InlineAlert tone="error">{message}</InlineAlert>
      {onRetry && retryLabel && (
        <Button variant="secondary" onClick={onRetry}>
          {retryLabel}
        </Button>
      )}
    </div>
  );
}
