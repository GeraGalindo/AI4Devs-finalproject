import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { I18nProvider } from '../../i18n/I18nProvider';
import { WeekdaySelector } from './WeekdaySelector';

function renderSelector(props: Partial<Parameters<typeof WeekdaySelector>[0]> = {}) {
  const onChange = vi.fn();
  render(
    <I18nProvider>
      <WeekdaySelector value={[1, 3]} onChange={onChange} {...props} />
    </I18nProvider>,
  );
  return onChange;
}

describe('WeekdaySelector (DEV-008)', () => {
  it('is a named group of checkboxes, Monday to Sunday, with the contract values', () => {
    renderSelector();
    const group = screen.getByRole('group', { name: 'Training days' });
    expect(group).toHaveAccessibleDescription('Choose from 2 to 6 days.');
    const boxes = screen.getAllByRole('checkbox');
    expect(boxes.map((box) => box.getAttribute('value'))).toEqual(['1', '2', '3', '4', '5', '6', '0']);
    expect(screen.getByRole('checkbox', { name: 'Monday' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Tuesday' })).not.toBeChecked();
  });

  it('reports the new selection in canonical order, by click or keyboard', async () => {
    const onChange = renderSelector();
    await userEvent.click(screen.getByRole('checkbox', { name: 'Sunday' }));
    expect(onChange).toHaveBeenLastCalledWith([0, 1, 3]);
    screen.getByRole('checkbox', { name: 'Monday' }).focus();
    await userEvent.keyboard(' ');
    expect(onChange).toHaveBeenLastCalledWith([3]);
  });

  it('links the error to the group and marks it invalid', () => {
    renderSelector({ error: 'Choose at least 2 days.' });
    const group = screen.getByRole('group', { name: 'Training days' });
    expect(group).toHaveAttribute('aria-invalid', 'true');
    expect(group).toHaveAccessibleDescription('Choose from 2 to 6 days. Choose at least 2 days.');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('can be disabled (for DEV-017)', () => {
    renderSelector({ disabled: true });
    for (const box of screen.getAllByRole('checkbox')) expect(box).toBeDisabled();
  });
});
