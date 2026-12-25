# AGENTS.md — Sora Coffee

Portfolio website for **Sora Coffee**, a fictional young specialty coffee shop in **Santa Barbara, California** (Location 01 open, Location 02 in planning). Built for **entrepreneur and small business owner** portfolio viewers.

## Start Here (Authoritative Context)

Read these two documents before making any changes:

1. **Design Spec:** `docs/superpowers/specs/2026-12-25-sora-coffee-design.md`
2. **Implementation Plan (7 tasks):** `docs/superpowers/plans/2026-12-25-sora-coffee.md`

Optional visual reference from brainstorming (Option **B · Clear Cerulean** was selected):
- `.superpowers/brainstorm/32409-1798202327/content/palette-and-flow.html`
- Remember to ignore `.superpowers/` in `.gitignore` during Task 1 (and clean up no files inside `docs/superpowers/`).

## Approved Execution Mode

- Use **Native** execution via `superpowers:executing-plans` (implement Tasks 1 through 7 sequentially in this session, using TDD per task, frequent git commits, and finishing with verification + one fresh whole-branch review).
- Also follow `superpowers:test-driven-development` and `superpowers:verification-before-completion`.
- Read `landing-page-design` and `frontend-design` before styling/polishing components if you need exact visual rule details; run a final `unslop-ui` pass before final screenshots if helpful.
- Communicate with the user in **Russian**; keep **all website UI, copy, metadata, alt text, and code** in **English**.

## Key Approved Decisions (Do Not Reopen)

- **Brand & world:** `Sora Coffee`, Santa Barbara, CA (`510 East Yanonali Street, Santa Barbara, CA 93103` fictional demo address).
- **Mood:** Bright, cool summer vacation morning — sunlit white plaster, pale oak, brushed steel, clear glass, cerulean ceramic accents, crisp blue sky. Never warm-beige/brown/kraft/serif coffee clichés.
- **Primary business flow:** Visit Location 01 + growth story (`Point 02`). **No** pre-order, **no** cart, **no** menu filter matrix.
- **Interaction philosophy:** Minimal clicking; memorable moments happen on scroll or passively. Only the bottom `Point 02` form is click-driven (`Opening updates` / `Share a space`).
- **Four chosen signature effects + restrained glass:**
  1. Whisper-quiet auto-drifting ticker (`Ticker.tsx`)
  2. Sticky scroll-linked chapter progression: `Morning light`, `The bar`, `The patio` (`StoryChapters.tsx`)
  3. Word-by-word scroll-linked tagline reveal (`TaglineReveal.tsx`)
  4. Full-width Clear Cerulean `Point 02` expansion sheet gliding in on scroll (`PointTwoSheet.tsx`)
  5. Restrained iOS-inspired Liquid Glass on the floating top nav pill (`Header.tsx`) and subtle `scale(0.98)` press feedback on buttons.
  - All 5 flags live in `src/config/motion.ts` (`MOTION_FLAGS`) so any effect can be disabled in one line later.
- **Palette (Option B · Clear Cerulean — flat backgrounds only):**
  - `--canvas: #FFFFFF` · `--surface: #F4F8FC` · `--sky-tint: #E8F3FC`
  - `--cerulean: #1E71BA` · `--cerulean-hover: #185E9C` · `--cerulean-ink: #114B80`
  - `--ink: #11161C` · `--ink-muted: #55606C` · `--border: rgba(17, 22, 28, 0.08)`
  - Keep solid `#FFFFFF` text on `#1E71BA` (`5.09:1`, never translucent white text on blue). Put the dual-mode `Point 02` form inside a crisp `#FFFFFF` inner card on the `#1E71BA` sheet for guaranteed WCAG AA contrast across inputs, errors (`#B42318`), and focus rings.
- **Typography & copy rules:**
  - Single font: `Geist` (`400`, `500`, `600`). Zero italics, zero `900` weights, zero second display font. `tabular-nums` on prices/hours.
  - Hero headline text-only gradient `#000000` to `#666666`, max width `680px`.
  - Sentence case, no hyphens inside prose/headings/labels, no banned filler words, no orphaned words (`text-wrap: balance` / `pretty`), no arrow glyphs appended to buttons, no uppercase tracked-out eyebrow labels.
- **Icons:** `@phosphor-icons/react` (`light` or `regular`). Never Material Icons.
- **Motion safety:** Curve `cubic-bezier(0.22, 1, 0.36, 1)`; animate only `transform` and `opacity` (plus subtle border-radius clipping if smooth); zero unthrottled `window.addEventListener('scroll')`; full `prefers-reduced-motion` support.
- **Photography:** Generate all 6 cohesive PNGs via the built-in `image-generator` subagent (Nano Banana) into `public/images/` (`hero-interior.png`, `chapter-morning.png`, `chapter-bar.png`, `chapter-patio.png`, `menu-drinks.png`, `location-exterior.png`). Visually inspect every single file via `read_file` for garbled text, warped geometry, or warm orange/sepia tint; regenerate any flawed shot. Zero baked-in text/logos in photos.
- **Ship completeness:** `public/_redirects` SPA fallback, branded inline SVG favicon, `<title>`, meta description, `og:image`, skip-to-content link, accessible `Privacy` and `Terms` modals (focus return + Escape close), custom branded `404` view, zero tracking cookies, honest demo-form confirmation copy.

## Completion Checklist

- [ ] `npx vitest run && npx tsc --noEmit && npm run build` passes cleanly
- [ ] All 6 generated photos visually verified via `read_file`
- [ ] Live browser check on `vite preview` at **`1440×900`** and **`390×844`**: zero console errors, zero horizontal overflow at `390px`, Hero CTA + upper photo above the fold, scroll chapters/word reveal/blue sheet/form/Privacy modal/`404` all verified
- [ ] Fresh reviewer pass over the whole branch (or `git diff` / files) before finishing
- [ ] Preview server stopped; final reply in Russian includes clickable links, how to toggle effects in `src/config/motion.ts`, and where to replace photos (`public/images/`)
