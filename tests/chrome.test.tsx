import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Header } from '../src/components/Header';
import { Hero } from '../src/components/Hero';
import { Ticker } from '../src/components/Ticker';

describe('Header', () => {
  it('opens the mobile menu drawer, closes on Escape, and closes on link click', async () => {
    const user = userEvent.setup();
    render(<Header activeSection="story" />);

    const toggle = screen.getByRole('button', { name: /open menu/i });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await user.click(toggle);
    expect(screen.getByRole('button', { name: /close menu/i })).toHaveAttribute(
      'aria-expanded',
      'true'
    );

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.getByRole('button', { name: /open menu/i })).toHaveAttribute(
      'aria-expanded',
      'false'
    );

    await user.click(screen.getByRole('button', { name: /open menu/i }));
    await user.click(screen.getByRole('link', { name: 'Menu', hidden: false }));
    expect(screen.getByRole('button', { name: /open menu/i })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
  });
});

describe('Hero', () => {
  it('renders headline, single primary CTA to #visit, and hero image', () => {
    render(<Hero />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Cool morning light, poured in Santa Barbara.'
    );
    const ctas = screen.getAllByRole('link');
    expect(ctas).toHaveLength(1);
    expect(ctas[0]).toHaveAttribute('href', '#visit');
    expect(screen.getByRole('img')).toHaveAttribute('src', '/images/hero-interior.png');
  });
});

describe('Ticker', () => {
  it('renders all coastal detail items cleanly', () => {
    render(<Ticker />);
    expect(screen.getAllByText('Single origin roasts').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Point 02 in planning').length).toBeGreaterThanOrEqual(1);
  });
});
