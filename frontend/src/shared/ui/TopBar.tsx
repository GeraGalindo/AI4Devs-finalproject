import type { ComponentPropsWithRef } from 'react';
import { classNames } from './classNames';
import './TopBar.css';

export type TopBarProps = Omit<ComponentPropsWithRef<'header'>, 'children' | 'title'> & {
  /** Título de la sección, ya traducido. El encabezado `h1` lo pone cada pantalla. */
  title: string;
};

/** Barra superior (DEV-039): título de la sección, con el área segura superior. */
export function TopBar({ title, className, ...props }: TopBarProps) {
  return (
    <header {...props} className={classNames('cc-top-bar', className)}>
      <p className="cc-top-bar__title">{title}</p>
    </header>
  );
}
