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

  it('traps Tab focus inside LegalModal and marks background landmarks inert while open', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    await user.click(screen.getByRole('button', { name: 'Privacy' }));
    const main = container.querySelector('main');
    const header = container.querySelector('header');
    expect(main).toHaveAttribute('inert');
    expect(header).toHaveAttribute('inert');

    const closeBtn = screen.getByRole('button', { name: /close dialog/i });
    const doneBtn = screen.getByRole('button', { name: 'Done' });
    expect(closeBtn).toHaveFocus();

    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(doneBtn).toHaveFocus();

    fireEvent.keyDown(document, { key: 'Tab' });
    expect(closeBtn).toHaveFocus();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(main).not.toHaveAttribute('inert');
    expect(header).not.toHaveAttribute('inert');
  });

  it('marks main inert and traps Tab focus while mobile menu drawer is open', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    const openBtn = screen.getByRole('button', { name: /open menu/i });
    await user.click(openBtn);
    const main = container.querySelector('main');
    expect(main).toHaveAttribute('inert');

    const closeBtn = screen.getByRole('button', { name: /close menu/i });
    closeBtn.focus();
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(screen.getByRole('link', { name: 'Point 02', hidden: false })).toHaveFocus();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(main).not.toHaveAttribute('inert');
  });

  it('supports roving tabindex and Arrow/Home/End keyboard navigation on Point 02 tabs', async () => {
    render(<App />);

    const updatesTab = screen.getByRole('tab', { name: 'Opening updates' });
    const spaceTab = screen.getByRole('tab', { name: 'Share a space' });

    expect(updatesTab).toHaveAttribute('tabindex', '0');
    expect(spaceTab).toHaveAttribute('tabindex', '-1');

    updatesTab.focus();
    fireEvent.keyDown(updatesTab, { key: 'ArrowRight' });
    expect(spaceTab).toHaveAttribute('aria-selected', 'true');
    expect(spaceTab).toHaveAttribute('tabindex', '0');
    expect(spaceTab).toHaveFocus();

    fireEvent.keyDown(spaceTab, { key: 'Home' });
    expect(updatesTab).toHaveAttribute('aria-selected', 'true');
    expect(updatesTab).toHaveFocus();

    fireEvent.keyDown(updatesTab, { key: 'End' });
    expect(spaceTab).toHaveAttribute('aria-selected', 'true');
    expect(spaceTab).toHaveFocus();
  });

  it('moves focus to confirmation heading on submit, exposes persistent live status, and refocuses email on reset', async () => {
    const user = userEvent.setup();
    render(<App />);

    const statusRegion = screen.getByRole('status');
    expect(statusRegion).toHaveAttribute('aria-live', 'polite');

    await user.type(screen.getByLabelText(/email/i), 'dana@example.com');
    await user.click(screen.getByRole('button', { name: 'Notify me' }));

    const confirmHeading = screen.getByRole('heading', { name: /you are on the list/i });
    expect(confirmHeading).toHaveFocus();
    expect(statusRegion).toHaveTextContent(/demo form/i);

    await user.click(screen.getByRole('button', { name: /send another note/i }));
    expect(screen.getByLabelText(/email/i)).toHaveFocus();
  });

  it('uses full-opacity WCAG AA placeholder ink on Point 02 inputs', () => {
    render(<App />);
    const emailInput = screen.getByLabelText(/email/i);
    expect(emailInput.className).not.toContain('placeholder:text-[#55606C]/70');
    expect(emailInput.className).toContain('placeholder:text-[#55606C]');
  });
});
