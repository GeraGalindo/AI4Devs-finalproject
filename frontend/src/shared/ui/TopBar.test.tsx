import { render, screen } from '@testing-library/react';
import { TopBar } from './TopBar';

describe('TopBar', () => {
  it('is a banner with the translated section title, which is not a heading', () => {
    render(<TopBar title="Today" />);
    expect(screen.getByRole('banner')).toHaveTextContent('Today');
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
  });
});
