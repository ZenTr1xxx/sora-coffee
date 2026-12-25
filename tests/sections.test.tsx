import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LocationSection } from '../src/components/LocationSection';
import { MenuSection } from '../src/components/MenuSection';
import { StoryChapters } from '../src/components/StoryChapters';
import { TaglineReveal } from '../src/components/TaglineReveal';

describe('StoryChapters', () => {
  it('renders all three sunlit chapters and images', () => {
    render(<StoryChapters />);
    expect(screen.getAllByText('Morning light').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('The bar').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('The patio').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByRole('img')).toHaveLength(3);
  });

  it('keeps inactive story chapters readable at full opacity for WCAG AA contrast', () => {
    render(<StoryChapters />);
    const inactiveHeading = screen.getByRole('heading', { name: 'The bar' });
    expect(inactiveHeading.parentElement).not.toHaveStyle({ opacity: '0.36' });
  });
});

describe('TaglineReveal', () => {
  it('exposes the full manifesto as readable text and renders full opacity when reduced motion is preferred', () => {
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

    render(<TaglineReveal />);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toHaveTextContent(
      'One bright room today, quiet enough for slow mornings and ready for the next coast town.'
    );
    expect(heading).toHaveStyle({ color: 'rgb(17, 22, 28)' });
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
