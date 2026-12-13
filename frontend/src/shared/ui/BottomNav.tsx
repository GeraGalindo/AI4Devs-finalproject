import type { ComponentPropsWithRef, ReactNode } from 'react';
import { NavLink } from 'react-router';
import { classNames } from './classNames';
import './BottomNav.css';

export interface NavItem {
  /** Ruta de la pestaña. */
  to: string;
  /** Texto visible, ya traducido. */
  label: string;
  /** Icono decorativo (`aria-hidden`): el texto siempre lo acompaña. */
  icon?: ReactNode;
}

export type BottomNavProps = Omit<ComponentPropsWithRef<'nav'>, 'aria-label' | 'children'> & {
  /** Nombre accesible de la navegación, ya traducido. */
  label: string;
  /** Solo pestañas con pantalla real (D-2: navegación progresiva, sin marcadores). */
  items: readonly NavItem[];
};

/**
 * Navegación principal (DEV-039): barra inferior hasta 1023 px y rail lateral (`NavRail`) a partir
 * de 1024 px, con el mismo marcado; el cambio es solo de CSS. `NavLink` marca la pestaña activa
 * con `aria-current="page"` (coincidencia exacta de la ruta, `end`).
 */
export function BottomNav({ label, items, className, ...props }: BottomNavProps) {
  return (
    <nav {...props} aria-label={label} className={classNames('cc-nav', className)}>
      <ul className="cc-nav__list">
        {items.map((item) => (
          <li key={item.to} className="cc-nav__item">
            <NavLink to={item.to} end className="cc-nav__link">
              {item.icon && (
                <span className="cc-nav__icon" aria-hidden="true">
                  {item.icon}
                </span>
              )}
              <span className="cc-nav__label">{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
