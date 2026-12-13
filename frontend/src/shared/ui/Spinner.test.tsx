import { render, screen } from '@testing-library/react';
import { Spinner } from './Spinner';

describe('Spinner', () => {
  it('announces its label politely and hides the decorative icon', () => {
    const { container } = render(<Spinner label="Loading…" className="extra" />);
    const status = screen.getByRole('status');
    expect(status).toHaveTextContent('Loading…');
    expect(status).toHaveAccessibleName('');
    expect(status).toHaveClass('cc-spinner', 'extra');
    expect(container.querySelector('.cc-spinner__icon')).toHaveAttribute('aria-hidden', 'true');
  });
});
