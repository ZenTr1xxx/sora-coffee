import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Header } from '../src/components/Header';
import { Hero } from '../src/components/Hero';
import { Ticker } from '../src/components/Ticker';
import { MOTION_FLAGS } from '../src/config/motion';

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

  it('keeps nav pill isolated and omits glass blur when enableLiquidGlass is false', async () => {
    const original = MOTION_FLAGS.enableLiquidGlass;
    MOTION_FLAGS.enableLiquidGlass = false;
    try {
      const user = userEvent.setup();
      render(<Header activeSection="story" />);

      const primaryNav = screen.getByRole('navigation', {
        name: /primary navigation/i,
      });
      expect(primaryNav.className).toContain('isolate');

      await user.click(screen.getByRole('button', { name: /open menu/i }));
      const panel = document.getElementById('mobile-nav-panel');
      expect(panel).not.toBeNull();
      expect(panel?.className).not.toContain('backdrop-blur');
    } finally {
      MOTION_FLAGS.enableLiquidGlass = original;
    }
  });

  it('closes mobile menu and unlocks body scroll on desktop resize, and allows drawer scrolling', async () => {
    const originalMatchMedia = window.matchMedia;
    const listeners = new Set<(event: MediaQueryListEvent) => void>();

    window.matchMedia = (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: (_type: string, cb: EventListenerOrEventListenerObject) => {
          if (query.includes('768px') && typeof cb === 'function') {
            listeners.add(cb as (event: MediaQueryListEvent) => void);
          }
        },
        removeEventListener: (_type: string, cb: EventListenerOrEventListenerObject) => {
          if (typeof cb === 'function') {
            listeners.delete(cb as (event: MediaQueryListEvent) => void);
          }
        },
        dispatchEvent: () => false,
      }) as MediaQueryList;

    try {
      const user = userEvent.setup();
      render(<Header activeSection="story" />);

      await user.click(screen.getByRole('button', { name: /open menu/i }));
      const panel = document.getElementById('mobile-nav-panel');
      expect(panel?.className).toContain('overflow-y-auto');
      expect(document.body.style.overflow).toBe('hidden');

      act(() => {
        for (const listener of listeners) {
          listener({ matches: true } as MediaQueryListEvent);
        }
      });

      expect(screen.getByRole('button', { name: /open menu/i })).toHaveAttribute(
        'aria-expanded',
        'false'
      );
      expect(document.body.style.overflow).toBe('');
    } finally {
      window.matchMedia = originalMatchMedia;
    }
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
    expect(screen.getByRole('img')).toHaveAttribute('src', '/images/hero-interior.webp');
  });
});

describe('Ticker', () => {
  it('renders all coastal detail items cleanly', () => {
    render(<Ticker />);
    expect(screen.getAllByText('Single origin roasts').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Point 02 in planning').length).toBeGreaterThanOrEqual(1);
  });

  it('renders a static wrapped row without duplicate marquee track under prefers-reduced-motion', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = (query: string) =>
      ({
        matches: query.includes('prefers-reduced-motion'),
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }) as MediaQueryList;

    try {
      const { container } = render(<Ticker />);
      expect(screen.getAllByText('Single origin roasts')).toHaveLength(1);
      expect(container.querySelector('.ticker-track')).toBeNull();
      expect(container.querySelector('.flex-wrap')).not.toBeNull();
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });
});
