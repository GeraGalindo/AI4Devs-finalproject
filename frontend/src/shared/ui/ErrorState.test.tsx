import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ErrorState } from './ErrorState';

describe('ErrorState', () => {
  it('announces the message as an alert and offers a manual retry', async () => {
    const onRetry = vi.fn();
    render(<ErrorState message="The service is temporarily unavailable." onRetry={onRetry} retryLabel="Try again" />);
    expect(screen.getByRole('alert')).toHaveTextContent('The service is temporarily unavailable.');
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('has no retry button without onRetry (for example, a non-retryable error)', () => {
    render(<ErrorState message="Something went wrong." retryLabel="Try again" />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('has no retry button without a label: components have no default texts', () => {
    render(<ErrorState message="Something went wrong." onRetry={() => {}} />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
