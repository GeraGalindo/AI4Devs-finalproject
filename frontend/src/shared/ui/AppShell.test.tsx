import { render, screen } from '@testing-library/react';
import { AppShell } from './AppShell';

describe('AppShell', () => {
  it('places the top bar, the content inside a single main landmark, and the navigation', () => {
    render(
      <AppShell topBar={<header>Top</header>} navigation={<nav aria-label="Main navigation" />}>
        <h1>Content</h1>
      </AppShell>,
    );
    const main = screen.getByRole('main');
    expect(main).toContainElement(screen.getByRole('heading', { name: 'Content' }));
    expect(main).not.toContainElement(screen.getByRole('banner'));
    expect(main).not.toContainElement(screen.getByRole('navigation', { name: 'Main navigation' }));
    expect(screen.getAllByRole('main')).toHaveLength(1);
    // Orden del documento (y del foco): barra superior, contenido y navegación.
    const shell = main.parentElement;
    expect(shell).toHaveClass('cc-app-shell');
    expect([...(shell?.children ?? [])].map((el) => el.tagName)).toEqual(['HEADER', 'MAIN', 'NAV']);
  });
});
