# Sora Coffee Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the minimalist white and Clear Cerulean (`#1E71BA`) portfolio website for Sora Coffee in Santa Barbara with four modular scroll/ambient effects, restrained Liquid Glass navigation, six cohesive Nano Banana photographs, a dual-mode `Point 02` growth form, accessible legal modals, and a branded `404` view.

**Architecture:** Single-page React + Vite + Tailwind CSS v4 + Motion (`framer-motion`) app with all copy in `src/data/content.ts`, all motion/effect toggles in `src/config/motion.ts`, pure validation/routing helpers under `src/lib/`, focused section components under `src/components/`, and six locally generated PNGs in `public/images/`. Unknown client routes render a branded `404` screen; `Privacy` and `Terms` open accessible modal dialogs so static hosting requires no server routes beyond `public/_redirects`.

**Tech Stack:** React 19, TypeScript, Vite 6+, Tailwind CSS v4 (`@tailwindcss/vite`), `framer-motion`, `@phosphor-icons/react`, `Geist` font (`@fontsource-variable/geist` with clean system fallback), Vitest + Testing Library + jsdom. Local runtime confirmed: Node `v26.15.0`, npm `12.2.3`, git `2.56.1`.

**Spec:** `/home/zentrix/Viridiana/Gemini/gemify/docs/superpowers/specs/2026-12-25-sora-coffee-design.md`

## Global Constraints

- Language: English everywhere in UI, copy, metadata, alt text, and validation/confirmation messages.
- Palette (flat backgrounds only, zero background gradients): `--canvas: #FFFFFF`, `--surface: #F4F8FC`, `--sky-tint: #E8F3FC`, `--cerulean: #1E71BA`, `--cerulean-hover: #185E9C`, `--cerulean-ink: #114B80`, `--ink: #11161C`, `--ink-muted: #55606C`, `--border: rgba(17, 22, 28, 0.08)`.
- Typography: single typeface `Geist` (`400`, `500`, `600`); zero italics; zero `900` weights; `tabular-nums` on prices/hours; hero heading text-only gradient `#000000` to `#666666` capped at `680px`; `text-wrap: balance` on headings and `text-wrap: pretty` on body prose; sentence case throughout; no hyphens inside prose, headings, or labels; no banned filler words.
- Named type styles only: `heading-1` (`60/60`, mobile `36/40`), `heading-2` (`48/48`, mobile `30/36`), `heading-3` (`36/40`, mobile `30/36`), `heading-5` (`24/32`), `title-3` (`16/24`, `500`), `body-2` (`16/24`, `500`), `body-3` (`16/24`, `400`), `body-5` (`14/20`, `500`), `body-6` (`14/20`, `400`), `button-md` (`16/24`, `600`), `button-sm` (`14/20`, `600`), `caption-2` (`14/20`, `400`), `caption-4` (`12/16`, `500`).
- Spacing strictly from `0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96` px. Never apply a border to only one side of a card. Nested radii follow `inner = outer - gap` when gap `< 32px` and result `> 2px`.
- Icons from `@phosphor-icons/react` (`light` or `regular`). Never Material Icons.
- Motion curve: `cubic-bezier(0.22, 1, 0.36, 1)`; layout transitions `500ms`, hover color/opacity `300ms`, active press `scale(0.98)`. Animate only `transform` and `opacity` (and subtle border-radius clipping if GPU-smooth). Zero unthrottled `window.addEventListener('scroll')`. Full `prefers-reduced-motion` support.
- WCAG AA contrast: solid `#FFFFFF` text on `#1E71BA` (`5.09:1`, never translucent white text on blue); form card uses `#FFFFFF` surface with `#11161C` ink, `#55606C` muted ink, and `#B42318` error ink.
- Responsive baseline: `390px` mobile (zero horizontal overflow, hero headline + CTA + upper photo frame above the fold) and `1440px` desktop.
- No pre-order, cart, checkout, click-heavy menu filters, analytics, tracking cookies, or backend APIs.

## Review Focus

1. **Switching form modes with active errors or typed fields:** switching between `Opening updates` and `Share a space` must clear stale inline errors from the previous mode while preserving shared `email` and `name` inputs. (Pinned in Task 6 `tests/App.test.tsx`.)
2. **Whitespace-only and padded email input:** `"   "` must fail required validation; `"  dana@example.com  "` must trim and pass email validation. (Pinned in Task 3 `tests/validation.test.ts`.)
3. **Native browser validation popups overriding inline errors:** `<form noValidate>` must be present so invalid submits render calm inline `role="alert"` errors instead of native tooltips. (Pinned in Task 6 `tests/App.test.tsx`.)
4. **Screen-reader integrity and reduced-motion readability of `TaglineReveal`:** the manifesto must expose a clean full-sentence accessible reading experience and render every word at full opacity when `enableWordReveal` is `false` or `prefers-reduced-motion` matches. (Pinned in Task 5 `tests/sections.test.tsx`.)
5. **Mobile menu dismissal and modal focus return:** pressing `Escape` or tapping a section link closes the mobile drawer, and closing `Privacy`/`Terms` restores keyboard focus to the triggering footer button. (Pinned in Task 4 `tests/chrome.test.tsx` and Task 6 `tests/App.test.tsx`.)

---

### Task 1: Project Scaffold, Tokens, Motion Flags, and Content Data

**Files:**
- Create: `.gitignore`, `package.json`, `vite.config.ts`, `tsconfig.json`, `vitest.config.ts`, `index.html`, `public/_redirects`
- Create: `src/config/motion.ts`
- Create: `src/data/content.ts`
- Create: `src/index.css`
- Test: `tests/content.test.ts`

**Interfaces:**
- Produces in `src/config/motion.ts`:
  - `MOTION_FLAGS: { enableLiquidGlass: boolean; enableTicker: boolean; enableStickyChapters: boolean; enableWordReveal: boolean; enableBlueSheetMotion: boolean }`
  - `EASE_OUT_IOS: readonly [0.22, 1, 0.36, 1]`
  - `TRANSITION_LAYOUT: { duration: 0.5; ease: typeof EASE_OUT_IOS }`
  - `TRANSITION_HOVER: { duration: 0.3; ease: typeof EASE_OUT_IOS }`
- Produces in `src/data/content.ts`:
  - `NAV_ITEMS: readonly { id: 'story' | 'menu' | 'visit' | 'next'; label: string }[]`
  - `HERO_CONTENT: { headlineLines: readonly [string, string]; subheadline: string; ctaLabel: string; note: string; image: { src: string; alt: string } }`
  - `TICKER_ITEMS: readonly string[]`
  - `STORY_CHAPTERS: readonly { id: string; title: string; description: string; image: string; alt: string }[]`
  - `TAGLINE_TEXT: string`
  - `MENU_GROUPS: readonly { id: string; title: string; items: readonly { name: string; description: string; price: string }[] }[]`
  - `MENU_IMAGE: { src: string; alt: string }`
  - `MENU_NOTE: string`
  - `LOCATION_CONTENT: { title: string; address: string; demoBadge: string; hours: string; note: string; mapsUrl: string; mapsLabel: string; image: { src: string; alt: string } }`
  - `POINT_TWO_CONTENT: { heading: string; description: string; confirmationUpdates: string; confirmationSpace: string }`
  - `LEGAL_DOCS: Record<'privacy' | 'terms', { title: string; paragraphs: readonly string[] }>`
  - `FOOTER_NOTICE: string`

- [ ] **Step 1: Initialize git repo, `.gitignore`, and Vite React TS project configuration**

Run `git init` (if `.git` does not exist) and create `.gitignore` (ignoring `node_modules`, `dist`, `.superpowers`, `*.log`, `.DS_Store`), `package.json`, `vite.config.ts` (`base: '/'`, `@vitejs/plugin-react`, `@tailwindcss/vite`), `tsconfig.json` (strict mode, `jsx: "react-jsx"`, `types: ["vitest/globals", "@testing-library/jest-dom"]`), `vitest.config.ts` (`environment: "jsdom"`, `setupFiles: "./tests/setup.ts"`), `tests/setup.ts` (`@testing-library/jest-dom/vitest`), `public/_redirects` (`/* /index.html 200`), and `index.html` (inline cerulean SVG horizon-arc favicon, `<title>Sora Coffee, Santa Barbara</title>`, meta description, `og:title`, `og:description`, `og:image` set to `/images/hero-interior.png` with comment to prepend production `https://` origin at deploy time).

- [ ] **Step 2: Install dependencies**

Run: `npm install react react-dom framer-motion @phosphor-icons/react @fontsource-variable/geist && npm install -D vite @vitejs/plugin-react tailwindcss @tailwindcss/vite typescript @types/react @types/react-dom vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom`
Expected: `node_modules` installed cleanly with exit code `0`. If `@fontsource-variable/geist` fails to resolve, install `@fontsource/geist` or include the Google Fonts `Geist:wght@400;500;600` `<link>` in `index.html`.

- [ ] **Step 3: Write the failing content hygiene test `tests/content.test.ts`**

```ts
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
```

- [ ] **Step 4: Run test to verify it fails**

Run: `npx vitest run tests/content.test.ts`
Expected: FAIL because `src/data/content.ts` does not exist yet.

- [ ] **Step 5: Implement `src/config/motion.ts`, `src/data/content.ts`, and `src/index.css`**

- `src/config/motion.ts`: export `MOTION_FLAGS` (all 5 flags defaulting to `true`), `EASE_OUT_IOS = [0.22, 1, 0.36, 1] as const`, `TRANSITION_LAYOUT`, and `TRANSITION_HOVER`.
- `src/data/content.ts`: exact verbatim copy from Spec Section 5 (6 Espresso and cold items `$4.25` to `$6.75`, 5 Morning plates `$4.75` to `$8.50`, 3 story chapters, 7 ticker phrases, Location 01 with Google Maps search URL `https://www.google.com/maps/search/?api=1&query=510+East+Yanonali+Street+Santa+Barbara+CA+93103`, honest demo confirmation strings explicitly saying no external email was sent, Privacy/Terms modal copy stating zero cookies/analytics are stored, `FOOTER_NOTICE`).
- `src/index.css`: import `@fontsource-variable/geist` (or Geist fallback) + `@import "tailwindcss";`, define `:root` palette tokens from Spec Section 5, define all 13 named text style classes (`.heading-1` through `.caption-4`), `.hero-text-gradient` (`#000000` to `#666666` text clip only), smooth scroll behavior, `text-wrap: balance` / `pretty`, `:focus-visible` ring, `.ticker-track` CSS keyframe marquee (`translate3d`), and `@media (prefers-reduced-motion: reduce)` disabling animations cleanly.

- [ ] **Step 6: Run test to verify it passes**

Run: `npx vitest run tests/content.test.ts`
Expected: PASS (4/4 tests passing).

- [ ] **Step 7: Commit**

```bash
git add .gitignore package.json package-lock.json vite.config.ts tsconfig.json vitest.config.ts index.html public/_redirects tests/setup.ts tests/content.test.ts src/config/motion.ts src/data/content.ts src/index.css
git commit -m "chore: scaffold Sora Coffee app, tokens, motion flags, and content data"
```

---

### Task 2: Generate and Visually Inspect All 6 Cohesive Photographs

**Files:**
- Create: `public/images/hero-interior.png` (`16:9`)
- Create: `public/images/chapter-morning.png` (`4:5`)
- Create: `public/images/chapter-bar.png` (`4:5`)
- Create: `public/images/chapter-patio.png` (`4:5`)
- Create: `public/images/menu-drinks.png` (`4:3`)
- Create: `public/images/location-exterior.png` (`4:3`)

**Interfaces:**
- Produces: 6 static local image files referenced by `src/data/content.ts` at `/images/<filename>.png`.

- [ ] **Step 1: Invoke `image-generator` subagents in parallel for all 6 shots**

Use the exact shared art direction from Spec Section 6: editorial architectural daylight photography, cool clear Santa Barbara 8:30 AM summer morning light, white plaster walls, pale oak wood, brushed stainless steel, clear ribbed glass, subtle cerulean glazed ceramics (`#1E71BA` family), crisp natural window/palm shadows, subtle natural film grain, zero text/signage/logos/watermarks anywhere, zero warm sepia/orange tint. Request exact aspect ratios (`16:9` hero, `4:5` chapters, `4:3` menu and exterior) and save outputs directly to `public/images/` (copying from returned paths if saved elsewhere).

- [ ] **Step 2: Visually inspect every generated image via `read_file`**

Check each of the 6 PNGs for: (a) zero garbled or accidental text/logos on cups, menus, or storefront, (b) consistent cool crisp white-and-blue morning color grading across all 6 frames, (c) clean architectural geometry and natural hands/objects (no warped saucers/glasses), and (d) matching aspect ratios.

- [ ] **Step 3: Regenerate any image that fails Step 2**

Re-run `image-generator` only for failed shots with targeted corrections, then re-inspect with `read_file`.

- [ ] **Step 4: Confirm files and sizes**

Run: `ls -lh public/images/`
Expected: all 6 `.png` files present, non-empty, clean filenames matching `src/data/content.ts`.

- [ ] **Step 5: Commit**

```bash
git add public/images/
git commit -m "assets: add cohesive Santa Barbara daylight photography set"
```

---

### Task 3: Pure Validation and Routing Helpers

**Files:**
- Create: `src/lib/validation.ts`
- Create: `src/lib/routing.ts`
- Test: `tests/validation.test.ts`

**Interfaces:**
- Produces in `src/lib/validation.ts`:
  - `FormMode = 'updates' | 'space'`
  - `GrowthFormValues = { name: string; email: string; city: string; note: string }`
  - `GrowthFormErrors = Partial<Record<keyof GrowthFormValues, string>>`
  - `validateGrowthForm(mode: FormMode, values: GrowthFormValues): GrowthFormErrors`
- Produces in `src/lib/routing.ts`:
  - `resolveRoute(pathname: string): 'home' | 'not-found'`

- [ ] **Step 1: Write the failing test `tests/validation.test.ts`**

```ts
import { describe, expect, it } from 'vitest';
import { validateGrowthForm } from '../src/lib/validation';
import { resolveRoute } from '../src/lib/routing';

describe('validateGrowthForm', () => {
  it('requires a valid email for opening updates and allows optional name', () => {
    expect(
      validateGrowthForm('updates', { name: '', email: '   ', city: '', note: '' })
    ).toEqual({ email: 'Enter your email address.' });

    expect(
      validateGrowthForm('updates', { name: '', email: 'not-an-email', city: '', note: '' })
    ).toEqual({ email: 'Enter a valid email address.' });

    expect(
      validateGrowthForm('updates', {
        name: '',
        email: '  dana@example.com  ',
        city: '',
        note: '',
      })
    ).toEqual({});
  });

  it('requires name, valid email, city, and note for space inquiries', () => {
    expect(
      validateGrowthForm('space', { name: ' ', email: 'bad', city: '', note: '   ' })
    ).toEqual({
      name: 'Enter your name.',
      email: 'Enter a valid email address.',
      city: 'Enter the city or neighborhood.',
      note: 'Share a brief note about the space.',
    });

    expect(
      validateGrowthForm('space', {
        name: 'Elena Morales',
        email: 'elena@coastrealty.example',
        city: 'Montecito',
        note: 'Corner storefront with morning sun and patio space.',
      })
    ).toEqual({});
  });
});

describe('resolveRoute', () => {
  it('maps root paths to home and unknown paths to not-found', () => {
    expect(resolveRoute('/')).toBe('home');
    expect(resolveRoute('')).toBe('home');
    expect(resolveRoute('/index.html')).toBe('home');
    expect(resolveRoute('/unknown')).toBe('not-found');
    expect(resolveRoute('/menu/missing')).toBe('not-found');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/validation.test.ts`
Expected: FAIL with module not found.

- [ ] **Step 3: Implement `src/lib/validation.ts` and `src/lib/routing.ts`**

Trim all values before checking. Email regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`. Use calm sentence-case error copy without exclamation marks or hyphens. `resolveRoute` normalizes trailing slashes on root (`/` / `""` / `/index.html` -> `'home'`, everything else -> `'not-found'`).

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/validation.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/validation.ts src/lib/routing.ts tests/validation.test.ts
git commit -m "feat: add growth form validation and route resolver"
```

---

### Task 4: Navigation Shell, Hero, and Whisper Ticker

**Files:**
- Create: `src/components/Header.tsx`
- Create: `src/components/Hero.tsx`
- Create: `src/components/Ticker.tsx`
- Test: `tests/chrome.test.tsx`

**Interfaces:**
- Consumes: `MOTION_FLAGS`, `EASE_OUT_IOS`, `TRANSITION_HOVER`, `TRANSITION_LAYOUT` from `src/config/motion.ts`; `NAV_ITEMS`, `HERO_CONTENT`, `TICKER_ITEMS` from `src/data/content.ts`.
- Produces:
  - `Header({ activeSection }: { activeSection: string }): JSX.Element`
  - `Hero(): JSX.Element`
  - `Ticker(): JSX.Element`

- [ ] **Step 1: Write the failing test `tests/chrome.test.tsx`**

```tsx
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/chrome.test.tsx`
Expected: FAIL with missing component files.

- [ ] **Step 3: Implement `Header.tsx`, `Hero.tsx`, and `Ticker.tsx`**

- `Header.tsx`: centered floating capsule off top edge (`top-4`). When `MOTION_FLAGS.enableLiquidGlass` is `true`, apply frosted translucent styling (`bg-white/75 backdrop-blur-xl saturate-180 border border-black/10 shadow-[0_8px_32px_rgba(17,22,28,0.08)]`); otherwise crisp opaque `bg-white border border-black/10`. Desktop shows `Sora` wordmark (`#top`), anchors `Story`, `Menu`, `Visit` with `layoutId` cerulean dot/pill indicator on `activeSection` (`aria-current="location"`), and compact cerulean pill button `Point 02` (`#next`). Mobile (`<md`) shows `Sora` + animated two-line morphing toggle (`aria-expanded`, `aria-controls`) opening a full-height frosted panel (`bg-white/95 backdrop-blur-2xl`) with links animating upward `24px` (`60ms` stagger capped at `400ms`), closing on `Escape` or link click.
- `Hero.tsx`: `#top` section on `#FFFFFF`, generous top padding clearing the floating bar (`pt-24 md:pt-32`), centered `heading-1` with `.hero-text-gradient`, `max-w-[680px]`, explicit `<br />` between headline lines, `body-3` subheadline (`max-w-[680px]`), single cerulean pill CTA `Visit Location 01` (`href="#visit"`, `active:scale-[0.98]`), quiet `caption-2` operational note, and `hero-interior.png` (`aspect-[4/3] md:aspect-[16/9]`, `rounded-2xl md:rounded-3xl`, `object-cover`, `eager` loading, subtle max-height constraint on desktop so top of the photo sits cleanly above the fold at `1440x900` and `390x844`).
- `Ticker.tsx`: hairline top/bottom border on `#F4F8FC`, `py-4`, overflows hidden; renders duplicated list with second copy marked `aria-hidden="true"` and animated via `.ticker-track` CSS keyframe marquee (pauses on hover). When `MOTION_FLAGS.enableTicker` is `false`, renders a single calm centered wrapped row without animation.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/chrome.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/Header.tsx src/components/Hero.tsx src/components/Ticker.tsx tests/chrome.test.tsx
git commit -m "feat: add floating glass header, sunlit hero, and ticker"
```

---

### Task 5: Story Chapters, Word Reveal, Menu, and Location 01

**Files:**
- Create: `src/components/StoryChapters.tsx`
- Create: `src/components/TaglineReveal.tsx`
- Create: `src/components/MenuSection.tsx`
- Create: `src/components/LocationSection.tsx`
- Test: `tests/sections.test.tsx`

**Interfaces:**
- Consumes: `MOTION_FLAGS`, `EASE_OUT_IOS`, `TRANSITION_LAYOUT` from `src/config/motion.ts`; `STORY_CHAPTERS`, `TAGLINE_TEXT`, `MENU_GROUPS`, `MENU_IMAGE`, `MENU_NOTE`, `LOCATION_CONTENT` from `src/data/content.ts`.
- Produces:
  - `StoryChapters(): JSX.Element`
  - `TaglineReveal(): JSX.Element`
  - `MenuSection(): JSX.Element`
  - `LocationSection(): JSX.Element`

- [ ] **Step 1: Write the failing test `tests/sections.test.tsx`**

```tsx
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/sections.test.tsx`
Expected: FAIL with missing modules.

- [ ] **Step 3: Implement the four section components**

- `StoryChapters.tsx` (`#story`): on desktop (`lg:grid lg:grid-cols-12 lg:gap-16`), left rail (`lg:col-span-5 lg:sticky lg:top-32 self-start`) shows the 3 chapter titles + descriptions, highlighting the active chapter (`IntersectionObserver` watching the 3 right-column image wrappers at `rootMargin: '-35% 0px -45% 0px'`) with full `#11161C` ink and a slim cerulean indicator bar while inactive chapters sit at muted opacity. Right column (`lg:col-span-7`) stacks 3 crisp `aspect-[4/5]` `rounded-3xl` photos with subtle `whileInView` reveal (`viewport={{ once: true, amount: 0.25 }}`). On mobile (`<lg`), render each photo directly paired with its title and description vertically (so images count remains exactly 3 in DOM — use responsive classes, not duplicate `<img>` elements!). Honor `MOTION_FLAGS.enableStickyChapters` by falling back to clean static paired rows when `false`.
- `TaglineReveal.tsx`: dedicated generous white section (`py-24 md:py-32`), `heading-2` (`max-w-[680px]`). Wrap the full sentence cleanly so spaces remain natural in `textContent` and screen readers read one continuous heading. Each word renders inside a `motion.span` with opacity driven sequentially across scroll progress (`useScroll({ target: ref, offset: ['start 0.85', 'center 0.45'] })` + `useTransform`) from `0.25` to `1.0`. When `MOTION_FLAGS.enableWordReveal` is `false` or `useReducedMotion()` is `true`, render plain full-opacity `#11161C` text.
- `MenuSection.tsx` (`#menu`): clean white section with `heading-3` `Menu`, pairing `menu-drinks.png` (`aspect-[4/3] rounded-3xl`) and two-column editorial list (`Espresso and cold` 6 items, `Morning plates` 5 items) with `tabular-nums`, hairline row dividers, `MENU_NOTE` beneath, zero buttons/filters/cart.
- `LocationSection.tsx` (`#visit`): rounded architectural panel (`bg-[#F4F8FC] border border-[rgba(17,22,28,0.08)] rounded-3xl p-4 md:p-8`) following nested radius math (`location-exterior.png` uses `rounded-2xl` / `rounded-xl` matching gap `< 32px`), pairing photo with Location 01 address, demo caption, hours, weather note, and `Open in Google Maps` button with Phosphor `ArrowUpRight` or `MapPin` icon (`MapPin` keeps button clean without trailing arrow glyph!).

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/sections.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/StoryChapters.tsx src/components/TaglineReveal.tsx src/components/MenuSection.tsx src/components/LocationSection.tsx tests/sections.test.tsx
git commit -m "feat: add story chapters, word reveal, menu, and location sections"
```

---

### Task 6: Clear Cerulean `Point 02` Sheet, Dual-Mode Form, Modals, 404, and App Assembly

**Files:**
- Create: `src/components/PointTwoSheet.tsx`
- Create: `src/components/LegalModal.tsx`
- Create: `src/components/NotFound.tsx`
- Create: `src/App.tsx`
- Create: `src/main.tsx`
- Test: `tests/App.test.tsx`

**Interfaces:**
- Consumes: `MOTION_FLAGS`, `EASE_OUT_IOS`, `TRANSITION_LAYOUT` from `src/config/motion.ts`; `NAV_ITEMS`, `POINT_TWO_CONTENT`, `LEGAL_DOCS`, `FOOTER_NOTICE` from `src/data/content.ts`; `validateGrowthForm` from `src/lib/validation.ts`; `resolveRoute` from `src/lib/routing.ts`; Tasks 4 and 5 components.
- Produces:
  - `PointTwoSheet({ onOpenLegal }: { onOpenLegal: (doc: 'privacy' | 'terms', trigger: HTMLButtonElement | null) => void }): JSX.Element`
  - `LegalModal({ doc, onClose }: { doc: 'privacy' | 'terms' | null; onClose: () => void }): JSX.Element | null`
  - `NotFound({ onGoHome }: { onGoHome: () => void }): JSX.Element`
  - Default export `App` wired inside `src/main.tsx` with `<MotionConfig reducedMotion="user">`.

- [ ] **Step 1: Write the failing integration test `tests/App.test.tsx`**

```tsx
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/App.test.tsx`
Expected: FAIL because components do not exist yet.

- [ ] **Step 3: Implement `PointTwoSheet.tsx`, `LegalModal.tsx`, `NotFound.tsx`, `App.tsx`, and `main.tsx`**

- `PointTwoSheet.tsx` (`#next`): outer wrapper (`ref`) drives scroll-linked arrival (`useScroll` + `useTransform` on `scale` `0.94 -> 1` and subtle top corner transition `rounded-t-[32px]` -> flat full-bleed feel when `MOTION_FLAGS.enableBlueSheetMotion` is `true` and `!prefersReducedMotion`). Surface color is flat `#1E71BA` with solid `#FFFFFF` heading/lead copy. Below it sits the crisp white inner card (`rounded-2xl bg-white p-6 md:p-8`) containing:
  - Segmented pill control (`role="tablist"`, `bg-[#F4F8FC] p-1 rounded-full`) with sliding `layoutId` active white pill (`Opening updates` / `Share a space`, `role="tab"`, `aria-selected`). Switching modes clears `errors` and keeps shared `email` and `name`.
  - `<form noValidate>` with proper `<label htmlFor>` bindings, `#B42318` inline error messages (`role="alert"`, `aria-invalid`, `aria-describedby`), visible focus ring, cerulean `#1E71BA` submit button (`hover:bg-[#185E9C] active:scale-[0.98]`), and calm confirmation view with `Send another note` reset button.
  - Footer directly below inside the cerulean sheet, separated by `border-t border-white/25`, solid `#FFFFFF` links (`Story`, `Menu`, `Visit`, `Point 02`, `Privacy` button, `Terms` button) and `FOOTER_NOTICE`.
- `LegalModal.tsx`: clean white modal dialog (`role="dialog" aria-modal="true" aria-labelledby`), backdrop click closes, `Escape` closes, closes cleanly with animated fade/scale.
- `NotFound.tsx`: clean white sunlit `404` page with `Page not found` heading, calm explanation, and `Back to Sora` button.
- `App.tsx`: tracks `pathname` via `resolveRoute` + `popstate` (and updates `window.history.pushState({}, '', '/')` when `Back to Sora` triggers `onGoHome`), tracks `activeSection` (`story`, `menu`, `visit`, `next`) with `IntersectionObserver`, stores `activeLegal` and trigger button ref so focus restores reliably when modal closes, renders skip-to-content link targeting `#main`.
- `main.tsx`: wraps `<App />` in `<MotionConfig reducedMotion="user">`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/App.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/PointTwoSheet.tsx src/components/LegalModal.tsx src/components/NotFound.tsx src/App.tsx src/main.tsx tests/App.test.tsx
git commit -m "feat: add Point 02 cerulean sheet, dual-mode form, modals, 404, and app wiring"
```

---

### Task 7: Full Verification, Visual Inspection (1440px and 390px), and Cleanup

**Files:**
- Modify: any file needing polish surfaced by live browser verification.

- [ ] **Step 1: Run full test suite, typecheck, and production build**

Run: `npx vitest run && npx tsc --noEmit && npm run build`
Expected: all Vitest suites pass, zero TypeScript errors, `dist/` builds cleanly with zero warnings about missing assets.

- [ ] **Step 2: Serve `dist/` locally and inspect in browser at `1440x900` and `390x844`**

Start `npx vite preview --port 4173 --host 127.0.0.1 --strictPort` as a background daemon, then delegate visual QA to the `browser` subagent to check:
1. Desktop `1440x900`: Hero headline/CTA/upper photo visible above fold, Liquid Glass pill floats cleanly, Ticker visible without jarring jump, scrolling updates Story sticky active chapter, Tagline words darken smoothly, Menu/Location photos render crisp with zero distortion/baked-in text, `Point 02` cerulean sheet glides in with legible white card form, submitting form works, Privacy modal opens and closes, zero console errors.
2. Mobile `390x844`: zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`), Hero primary CTA visible on first screen, mobile menu opens as full-height frosted panel, stacked chapters and menu look balanced, cerulean form fits cleanly inside `390px`.
3. Unknown route `/missing-page`: renders branded `404` and returns home cleanly.

- [ ] **Step 3: Fix any layout, spacing, or contrast issues found, then re-run Step 1 & Step 2**

Apply targeted edits only if visual inspection finds real defects.

- [ ] **Step 4: Stop temporary preview and brainstorm servers, verify clean git status**

Stop the `vite preview` daemon task and run `bash /home/zentrix/.gemini/config/plugins/superpowers/skills/brainstorming/scripts/stop-server.sh` (or confirm brainstorm session dir stopped). Run `git status` and commit any final polish edits.
