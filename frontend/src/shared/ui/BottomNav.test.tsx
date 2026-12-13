import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { BottomNav, type NavItem } from './BottomNav';

const items: NavItem[] = [
  { to: '/', label: 'Today', icon: <svg data-testid="icon" /> },
  { to: '/other', label: 'Other' },
];

function Location() {
  return <output data-testid="location">{useLocation().pathname}</output>;
}

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="*" element={<BottomNav label="Main navigation" items={items} />} />
      </Routes>
      <Location />
    </MemoryRouter>,
  );
}

describe('BottomNav', () => {
  it('is a named navigation landmark with one link per item, and only those items', () => {
    renderAt('/');
    const nav = screen.getByRole('navigation', { name: 'Main navigation' });
    expect(within(nav).getAllByRole('link').map((link) => link.textContent)).toEqual(['Today', 'Other']);
    expect(within(nav).getByRole('link', { name: 'Today' })).toHaveAttribute('href', '/');
  });

  it('marks only the exact active route with aria-current="page"', () => {
    renderAt('/other');
    expect(screen.getByRole('link', { name: 'Other' })).toHaveAttribute('aria-current', 'page');
    // `/` no está activo en `/other`: la coincidencia es exacta (`end`).
    expect(screen.getByRole('link', { name: 'Today' })).not.toHaveAttribute('aria-current');
  });

  it('keeps the icon decorative: the accessible name is the text', () => {
    renderAt('/');
    const icon = screen.getByTestId('icon');
    expect(icon.parentElement).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('link', { name: 'Today' })).toHaveAccessibleName('Today');
  });

  it('is operable with the keyboard', async () => {
    const user = userEvent.setup();
    renderAt('/');
    await user.tab();
    expect(screen.getByRole('link', { name: 'Today' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('link', { name: 'Other' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(screen.getByTestId('location')).toHaveTextContent('/other');
    expect(screen.getByRole('link', { name: 'Other' })).toHaveAttribute('aria-current', 'page');
  });
});
