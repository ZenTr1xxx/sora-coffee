import { describe, expect, it } from 'vitest';
import {
  HERO_CONTENT,
  LOCATION_CONTENT,
  MENU_GROUPS,
  POINT_TWO_CONTENT,
  STORY_CHAPTERS,
  TAGLINE_TEXT,
  TICKER_ITEMS,
} from '../src/data/content';

const BANNED_WORDS = [
  'revolutionize',
  'supercharge',
  'cutting edge',
  'effortless',
  'transform your workflow',
  'take it to the next level',
  'harness the power',
  'world class',
];

describe('content contract and copy hygiene', () => {
  it('defines exact section counts from the spec', () => {
    expect(STORY_CHAPTERS).toHaveLength(3);
    expect(MENU_GROUPS).toHaveLength(2);
    expect(MENU_GROUPS[0].items).toHaveLength(6);
    expect(MENU_GROUPS[1].items).toHaveLength(5);
    expect(TICKER_ITEMS).toHaveLength(7);
  });

  it('locks hero headline, tagline, and Location 01 demo address', () => {
    expect(HERO_CONTENT.headlineLines).toEqual([
      'Cool morning light,',
      'poured in Santa Barbara.',
    ]);
    expect(TAGLINE_TEXT).toBe(
      'One bright room today, quiet enough for slow mornings and ready for the next coast town.'
    );
    expect(LOCATION_CONTENT.address).toBe(
      '510 East Yanonali Street, Santa Barbara, CA 93103'
    );
  });

  it('contains no hyphens or banned filler words in UI prose', () => {
    const strings = [
      ...HERO_CONTENT.headlineLines,
      HERO_CONTENT.subheadline,
      HERO_CONTENT.ctaLabel,
      HERO_CONTENT.note,
      ...TICKER_ITEMS,
      ...STORY_CHAPTERS.flatMap((c) => [c.title, c.description]),
      TAGLINE_TEXT,
      ...MENU_GROUPS.flatMap((g) => [
        g.title,
        ...g.items.flatMap((item) => [item.name, item.description]),
      ]),
      LOCATION_CONTENT.title,
      LOCATION_CONTENT.note,
      POINT_TWO_CONTENT.heading,
      POINT_TWO_CONTENT.description,
    ];

    for (const value of strings) {
      expect(value).not.toContain('-');
      const lower = value.toLowerCase();
      for (const word of BANNED_WORDS) {
        expect(lower).not.toContain(word);
      }
    }
  });

  it('uses realistic non-round dollar prices on menu items', () => {
    for (const group of MENU_GROUPS) {
      for (const item of group.items) {
        expect(item.price).toMatch(/^\$\d+\.\d{2}$/);
        expect(item.price.endsWith('.00')).toBe(false);
      }
    }
  });
});
