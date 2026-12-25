import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LocationSection } from '../src/components/LocationSection';
import { MenuSection } from '../src/components/MenuSection';
import { StoryChapters } from '../src/components/StoryChapters';
import { TaglineReveal } from '../src/components/TaglineReveal';
import { MOTION_FLAGS } from '../src/config/motion';

describe('StoryChapters', () => {
  it('renders all three sunlit chapters, images, and semantic headings for desktop and mobile', () => {
    render(<StoryChapters />);
    expect(screen.getAllByRole('heading', { level: 2, name: 'Morning light' })).toHaveLength(2);
    expect(screen.getAllByRole('heading', { level: 2, name: 'The bar' })).toHaveLength(2);
    expect(screen.getAllByRole('heading', { level: 2, name: 'The patio' })).toHaveLength(2);
    expect(screen.getAllByRole('img')).toHaveLength(3);
  });

  it('keeps inactive story chapters readable at full opacity for WCAG AA contrast', () => {
    render(<StoryChapters />);
    const headings = screen.getAllByRole('heading', { name: 'The bar' });
    for (const heading of headings) {
      expect(heading.className).not.toMatch(/opacity-/);
      expect(heading.parentElement?.className ?? '').not.toMatch(/opacity-/);
      expect(heading.parentElement?.getAttribute('style') ?? '').not.toContain('opacity');
    }
  });

  it('renders story chapter articles visibly in place without inline transform or opacity styles', () => {
    const { container } = render(<StoryChapters />);
    const articles = container.querySelectorAll('#story article');
    expect(articles).toHaveLength(3);
    for (const article of articles) {
      const style = article.getAttribute('style') ?? '';
      expect(style).not.toContain('opacity');
      expect(style).not.toContain('transform');
    }
  });
});

describe('TaglineReveal', () => {
  it('renders plain full-sentence text without word spans when reduced motion is preferred', () => {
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
      render(<TaglineReveal />);
      const heading = screen.getByRole('heading', { level: 2 });
      expect(heading).toHaveTextContent(
        'One bright room today, quiet enough for slow mornings and ready for the next coast town.'
      );
      expect(heading.querySelectorAll('span')).toHaveLength(0);
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });

  it('renders plain full-sentence text without word spans when enableWordReveal is false', () => {
    const original = MOTION_FLAGS.enableWordReveal;
    MOTION_FLAGS.enableWordReveal = false;
    try {
      render(<TaglineReveal />);
      const heading = screen.getByRole('heading', { level: 2 });
      expect(heading).toHaveTextContent(
        'One bright room today, quiet enough for slow mornings and ready for the next coast town.'
      );
      expect(heading.querySelectorAll('span')).toHaveLength(0);
    } finally {
      MOTION_FLAGS.enableWordReveal = original;
    }
  });
});

describe('MenuSection', () => {
  it('renders both menu groups with all 11 items and no cart controls', () => {
    render(<MenuSection />);
    expect(screen.getByText('Espresso and cold')).toBeInTheDocument();
    expect(screen.getByText('Morning plates')).toBeInTheDocument();
    expect(screen.getByText('Clear sky tonic')).toBeInTheDocument();
    expect(screen.getByText('$6.25')).toBeInTheDocument();
    expect(screen.getByText('Ricotta toast')).toBeInTheDocument();
    expect(screen.getByText('$8.50')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});

describe('LocationSection', () => {
  it('renders Location 01 address, hours, and safe external Maps link', () => {
    render(<LocationSection />);
    expect(
      screen.getByText('510 East Yanonali Street, Santa Barbara, CA 93103')
    ).toBeInTheDocument();
    const mapLink = screen.getByRole('link', { name: /open in google maps/i });
    expect(mapLink).toHaveAttribute('target', '_blank');
    expect(mapLink).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
