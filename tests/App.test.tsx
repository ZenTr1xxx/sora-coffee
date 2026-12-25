import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../src/App';

beforeEach(() => {
  window.history.replaceState({}, '', '/');
});

describe('App growth form and navigation flows', () => {
  it('shows inline validation error with noValidate, clears stale errors on tab switch, and preserves email', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);
    const form = container.querySelector('form');
    expect(form).toHaveAttribute('novalidate');

    const emailInput = screen.getByLabelText(/email/i);
    await user.type(emailInput, 'bad-email');
    await user.click(screen.getByRole('button', { name: 'Notify me' }));

    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email address.');

    await user.click(screen.getByRole('tab', { name: 'Share a space' }));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toHaveValue('bad-email');
  });

  it('submits both form modes and shows honest demo confirmations', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText(/email/i), 'dana@example.com');
    await user.click(screen.getByRole('button', { name: 'Notify me' }));
    expect(screen.getByText(/demo form/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /send another note/i }));
    await user.click(screen.getByRole('tab', { name: 'Share a space' }));
    await user.type(screen.getByLabelText(/^name$/i), 'Elena Morales');
    await user.type(screen.getByLabelText(/email/i), 'elena@coastrealty.example');
    await user.type(screen.getByLabelText(/city or neighborhood/i), 'Montecito');
    await user.type(screen.getByLabelText(/about the space/i), 'Sunny corner room');
    await user.click(screen.getByRole('button', { name: 'Send space details' }));
    expect(screen.getByText(/demo form/i)).toBeInTheDocument();
  });

  it('opens Privacy modal and restores focus to the footer trigger on Escape', async () => {
    const user = userEvent.setup();
    render(<App />);

    const privacyBtn = screen.getByRole('button', { name: 'Privacy' });
    await user.click(privacyBtn);
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(privacyBtn).toHaveFocus();
  });

  it('renders branded 404 for unknown paths and returns home', async () => {
    window.history.replaceState({}, '', '/non-existent-route');
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Back to Sora' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Cool morning light, poured in Santa Barbara.'
    );
  });
});
