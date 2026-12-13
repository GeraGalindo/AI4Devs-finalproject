import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { I18nProvider } from '../../i18n/I18nProvider';
import { TimezoneSelect } from './TimezoneSelect';

function renderSelect(value: string, error?: string) {
  const onChange = vi.fn();
  render(
    <I18nProvider>
      <TimezoneSelect value={value} onChange={onChange} error={error} />
    </I18nProvider>,
  );
  return onChange;
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('TimezoneSelect (DEV-008; HU-07)', () => {
  it('shows the saved zone selected in a labelled list of IANA zones', async () => {
    const onChange = renderSelect('Europe/Madrid');
    const select = screen.getByRole('combobox', { name: 'Time zone' });
    expect(select).toHaveValue('Europe/Madrid');
    expect(select).toHaveAccessibleDescription('Your day starts and ends in this time zone.');
    await userEvent.selectOptions(select, 'America/Bogota');
    expect(onChange).toHaveBeenCalledWith('America/Bogota');
  });

  it('keeps a saved zone that the browser list does not offer', () => {
    vi.spyOn(Intl, 'supportedValuesOf').mockReturnValue(['Europe/Madrid']);
    renderSelect('America/Bogota');
    const select = screen.getByRole('combobox', { name: 'Time zone' });
    expect(select).toHaveValue('America/Bogota');
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['America/Bogota', 'Europe/Madrid', 'UTC']);
  });

  it('without a browser list, falls back to a text field', () => {
    vi.spyOn(Intl, 'supportedValuesOf').mockImplementation(() => {
      throw new RangeError('unsupported');
    });
    renderSelect('Europe/Madrid', 'Enter a valid IANA time zone, for example Europe/Madrid.');
    const input = screen.getByRole('textbox', { name: 'Time zone' });
    expect(input).toHaveValue('Europe/Madrid');
    expect(input).toHaveAttribute('aria-invalid', 'true');
  });
});
