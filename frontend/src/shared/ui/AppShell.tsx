import type { ReactNode } from 'react';
import './AppShell.css';

export interface AppShellProps {
  /** Normalmente, `TopBar`. */
  topBar: ReactNode;
  /** Normalmente, `BottomNav` (barra inferior o rail según el ancho). */
  navigation: ReactNode;
  /** Contenido de la pantalla, dentro de `<main>`. */
  children: ReactNode;
}

/**
 * Estructura de las pantallas con sesión (DEV-039): barra superior, contenido y navegación. Una
 * columna desde 320 px; contenido de hasta 640 px desde 768 px y de hasta 720 px junto al rail
 * desde 1024 px (`docs/design-system.md` §4). Respeta las áreas seguras. Sin textos propios.
 */
export function AppShell({ topBar, navigation, children }: AppShellProps) {
  return (
    <div className="cc-app-shell">
      {topBar}
      <main className="cc-app-shell__main">{children}</main>
      {navigation}
    </div>
  );
}
