# Sora Coffee — Design Specification

Date: 2026-12-25
Status: Ready for user approval (builder check completed)
Workspace: `/home/zentrix/Viridiana/Gemini/gemify`

## 1. Intent and Why

Sora Coffee is a portfolio website for a fictional, young specialty coffee shop based in Santa Barbara, California. It currently operates one sunlit neighborhood bar and plans to expand to a second coastal location.

- **Portfolio audience:** Entrepreneurs and small business owners evaluating the designer's ability to build calm, trustworthy, distinctive websites that feel ready for real customers on mobile phones.
- **Emotional impression:** Stepping into a modern white coffee bar on a bright, cool summer vacation morning — crisp sunlight through tall windows, comfortable breeze, clear blue sky, unhurried calm.
- **Core interaction philosophy:** Minimal clicking. Visitors experience the brand's memorable moments naturally by scrolling rather than hunting through filters, tabs, or interactive puzzles. The only purposeful interactive input on the page is the dual-mode growth form at the end.

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- Deliver a clean, minimalist white and Clear Cerulean (`#1E71BA`) English website that reads as a real, confident Santa Barbara coffee business.
- Work seamlessly at `390px` mobile width with zero horizontal overflow, thumb-friendly tap targets, native scroll physics, and crisp 60fps animations.
- Showcase four distinct, modular scroll/ambient signature moments alongside restrained iOS-inspired liquid glass navigation and tactile button feedback:
  1. Whisper-quiet auto-drifting detail ticker.
  2. Sticky scroll-linked chapter progression (`Morning light`, `The bar`, `The patio`).
  3. Word-by-word scroll-linked tagline reveal.
  4. Full-width Clear Cerulean `Point 02` expansion sheet gliding into view on scroll.
- Support both business scenarios cleanly: visiting Location 01 and capturing growth interest (opening email subscription and space/partnership inquiries).
- Use a cohesive, photorealistic set of locally bundled generated photographs (via `image-generator` / Nano Banana) with zero text baked into images so assets are consistent and easy for the user to swap later.

### Non-Goals
- No e-commerce, shopping cart, online pre-ordering, checkout, or payment integration.
- No multi-step drink configurator, menu filter matrix, or click-heavy exploration gimmicks.
- No real backend, CRM, database, email sending API, or third-party analytics/tracking cookies.
- No multi-page CMS or separate blog/investor portal.

### Anti-Goals (Would make this fail even if it works)
- Looking like a stereotypical warm-beige, kraft-paper, dark-brown, serif-heavy café template.
- Breaking or feeling awkward on mobile (`390px`), using scroll-jacking, WebGL canvases, heavy blur soup, or tiny unclickable "designer-only" navigation.
- Overloading every card with glassmorphism or running competing animations simultaneously.
- Generic AI visuals with garbled text, plastic lighting, or orange-teal filters.
- Generic SaaS copy clichés (buzzwords, uppercase eyebrow labels above every heading, hyphens inside prose, orphaned words, or arrow glyphs appended to buttons).

## 3. Constraints

- **Language:** English across the entire UI, copy, metadata, and error/confirmation messages.
- **Responsive baseline:** Primary verification at `390px` (mobile) and `1440px` (desktop), plus smooth scaling across tablet (`768px–1024px`).
- **Accessibility and motion safety:**
  - WCAG AA contrast on all text and interactive controls (`#1E71BA` with `#FFFFFF` text meets ~5.1:1; `#55606C` muted ink on `#FFFFFF` and `#F4F8FC` meets >6:1).
  - Keyboard-accessible navigation, skip-to-content link, visible focus rings, semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`).
  - Full `prefers-reduced-motion` support: manifesto renders immediately at full ink opacity, ticker stops drifting, scroll transforms fall back to static framing or plain opacity transitions.
- **Performance:** Only animate GPU-friendly properties (`transform`, `opacity`, and subtle `clip-path` if needed). Never attach unthrottled `window.addEventListener('scroll')` handlers; use `motion` (`framer-motion`) `useScroll` + `useTransform` on wrapper refs and `IntersectionObserver`.

## 4. Approaches Considered

| Approach | Summary | Tradeoffs | Decision |
|---|---|---|---|
| **A. React + Vite + Tailwind + Motion (SPA)** | Single smooth scrolling landing page with modular React sections, `src/config/motion.ts` effect toggles, accessible utility views/modals, and local generated photos. | Requires a standard `npm` build step; gives silky 60fps scroll-linked choreography, clean modular toggleability for removing any effect later, and easy portfolio deployment. | **Selected by user** |
| B. Single static HTML file | Vanilla HTML/CSS/JS with no build tooling. | Zero dependencies and instant open; much harder to maintain synchronized scroll-linked chapters, word reveals, smooth springs, and validated dual-mode forms cleanly across mobile devices. | Rejected |
| C. Multi-page Next.js site | Separate routes for Home, Menu, Growth, Legal. | Better only for a live multi-location chain with page-level SEO; breaks the continuous single-scroll story and adds unnecessary infrastructure for a one-location portfolio concept. | Rejected |

## 5. Visual System and Architecture (Agreed Decisions)

### Color Palette — Option B: Clear Cerulean (Selected by user)
Flat backgrounds only (no CSS background gradients).

| Token | Hex / Value | Role |
|---|---|---|
| `--canvas` | `#FFFFFF` | Primary sunlit white page background |
| `--surface` | `#F4F8FC` | Calm secondary card/section tint (e.g., Location 01 card) |
| `--sky-tint` | `#E8F3FC` | Subtle tint for ticker/active accents |
| `--cerulean` | `#1E71BA` | Primary brand accent, primary button, `Point 02` expansion sheet |
| `--cerulean-hover` | `#185E9C` | Hover/pressed state for cerulean controls |
| `--cerulean-ink` | `#114B80` | Text on white buttons inside the cerulean sheet |
| `--ink` | `#11161C` | Primary body and heading text |
| `--ink-muted` | `#55606C` | Secondary descriptions, metadata, prices |
| `--border` | `rgba(17, 22, 28, 0.08)` | Hairline row dividers and full-perimeter card borders (never single-sided card borders) |

### Typography
- Single typeface: **`Geist`** (loaded cleanly via `@fontsource/geist` or Google Fonts `<link>` — weights `400`, `500`, `600`). No italics, no `900` black weights, no second display font. Use `font-variant-numeric: tabular-nums` on menu prices and opening hours.
- Only define and use the named styles actually needed on this page, mapped strictly to Tailwind's default scale:

| Class | Scale step | Size / Line height | Weight | Usage |
|---|---|---|---|---|
| `heading-1` | `text-6xl` (mobile `text-4xl`) | `60 / 60` (`36 / 40` mobile) | `600` | Hero headline |
| `heading-2` | `text-5xl` (mobile `text-3xl`) | `48 / 48` (`30 / 36` mobile) | `600` | Word-by-word tagline reveal |
| `heading-3` | `text-4xl` (mobile `text-3xl`) | `36 / 40` (`30 / 36` mobile) | `600` | Section headings (`Menu`, `Visit`, `Point 02`, `404`) |
| `heading-5` | `text-2xl` | `24 / 32` | `600` | Story chapter titles and modal titles |
| `title-3` | `text-base` | `16 / 24` | `500` | Menu group titles, nav wordmark, form labels |
| `body-2` | `text-base` | `16 / 24` | `500` | Menu item names, active nav/segment items |
| `body-3` | `text-base` | `16 / 24` | `400` | Lead descriptions, story copy, body prose |
| `body-5` | `text-sm` | `14 / 20` | `500` | Header links, metadata values |
| `body-6` | `text-sm` | `14 / 20` | `400` | Tasting notes, helper copy, form errors, footer text |
| `button-md` | `text-base` | `16 / 24` | `600` | Primary Hero, Visit, and form submit buttons |
| `button-sm` | `text-sm` | `14 / 20` | `600` | Compact nav button (`Point 02`) and secondary actions |
| `caption-2` | `text-sm` | `14 / 20` | `400` | Ticker items, quiet hero operational note |
| `caption-4` | `text-xs` | `12 / 16` | `500` | Discreet status badge, demo concept caption |

- Hero headline uses a subtle text-only left-to-right gradient (`#000000` to `#666666`), capped at `680px` width with intentional line breaks.
- `text-wrap: balance` on headings and `text-wrap: pretty` on body copy. Sentence case throughout. No hyphens inside headings, labels, or running copy.

### Spacing, Radii, and Icons
- Spacing values strictly from this 13-step scale (no off-scale pixel values):
  `0px`, `2px`, `4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `40px`, `48px`, `64px`, `80px`, `96px` (`Spacing-900` = `96px`).
- Main buttons use `8px` vertical / `12px` horizontal padding (compact header pill buttons) or `12px` vertical / `24px` horizontal padding (prominent hero/form buttons), staying strictly on the spacing scale.
- Corner radii strictly Tailwind scale values; nested elements inside containers with `<32px` padding follow `inner = outer - gap` when result `> 2px` (for example, `rounded-2xl` 16px outer container with `8px` padding wraps `rounded-lg` 8px inner elements).
- Icons from **`@phosphor-icons/react`** (`light` or `regular` weight). Never Material Icons.

### Motion Architecture and Toggle Flags
Base curve: `cubic-bezier(0.22, 1, 0.36, 1)`. Layout/position transitions `500ms`, hover color/opacity `300ms`. Tactile button press feedback: `scale(0.98)` active state.

All signature effects are isolated in `src/config/motion.ts` so the user can inspect the finished site and disable any individual effect in one line:
- `enableLiquidGlass: true` — floating top nav pill uses frosted translucent glass (`backdrop-filter: blur(20px) saturate(180%)`), subtle light rim border, soft elevation shadow, and subtle morphing active link indicator.
- `enableTicker: true` — slow continuous horizontal detail marquee between Hero and Story.
- `enableStickyChapters: true` — desktop sticky left column synced to 3 right-column sunlit photos as the user scrolls.
- `enableWordReveal: true` — word-by-word opacity progression from `0.25` to `1.0` across the tagline reveal section.
- `enableBlueSheetMotion: true` — scroll-linked glide/scale reveal (`scale: 0.94 -> 1`, smooth corner flattening) on the cerulean `Point 02` expansion sheet.

### Page Structure (6 Sections + Utility Views)

1. **Floating Liquid Glass Navigation (`Header`)**
   - Centered floating pill off the top edge (`top-4`), sized to content: `Sora` wordmark (links to top), anchors `Story`, `Menu`, `Visit`, and compact cerulean button `Point 02`.
   - Active section indicator updated via `IntersectionObserver`.
   - Mobile (`<768px`): compact pill showing `Sora` and animated two-line morphing menu toggle. Tapping opens a full-height high-opacity frosted panel where links enter sequentially (`24px` upward fade, `60ms` stagger, capped at `400ms`).

2. **Section 01 — Hero (`#top`)**
   - Pure `#FFFFFF` canvas, centered heading (`heading-1`, `max-w-[680px]`):
     - Headline (intentional two-line break):
       `Cool morning light,`
       `poured in Santa Barbara.`
     - Subheadline (`body-3`, `max-w-[680px]`): `Sora Coffee is our first sunlit bar near the coast. Clean espresso, cold drinks, and quiet seats before the day warms up.`
     - Single primary CTA button (`Visit Location 01`, scrolling smoothly to `#visit`).
     - Quiet plain-text operational note (`caption-2`): `Open daily from 7 AM to 4 PM in Santa Barbara`
   - Below the text stack: wide sunlit architectural photograph (`hero-interior.png`, `aspect-[16/9]` desktop, `aspect-[4/3]` mobile) with clean rounded corners (`rounded-3xl` desktop / `rounded-2xl` mobile), sized so the headline, CTA, and upper interior frame appear above the fold at both `1440px` and `390px`.

3. **Section 02 — Auto-Drifting Detail Ticker (`Ticker`)**
   - Full-width band framed by subtle top and bottom hairline dividers on `#F4F8FC`.
   - Slow continuous CSS `translate3d` marquee (duplicated track for seamless loop, pauses on hover, static wrapped row under `prefers-reduced-motion`).
   - Quiet short phrases: `Single origin roasts`, `Cool Pacific morning breeze`, `White plaster and pale oak`, `Sunlit patio seating`, `Cold brew tonic`, `Location 01 open now`, `Point 02 in planning`.

4. **Section 03 — Sticky Scroll Chapter (`#story`)**
   - Desktop (`lg:grid-cols-12`): left column (`lg:col-span-5`, `lg:sticky lg:top-32`) presents the 3 moments of a day at Sora without requiring clicks:
     - `Morning light` — cool breeze, early pour overs, quiet window seats.
     - `The bar` — single origin espresso, clear glass, unhurried craft.
     - `The patio` — whitewashed walls, pale shadows, clear sky overhead.
   - Right column (`lg:col-span-7`) stacks 3 matching `4:5` photographs (`chapter-morning.png`, `chapter-bar.png`, `chapter-patio.png`). As each photograph crosses the viewport focus zone, the corresponding left-side chapter transitions smoothly to active ink with a slim cerulean indicator bar while inactive chapters recede gently.
   - Mobile (`<1024px`): clean vertical stack pairing each photo directly with its title and one-sentence description, with gentle one-time scroll entrance reveals.

5. **Section 04 — Word-by-Word Tagline Reveal (`TaglineReveal`)**
   - Dedicated spacious white section (`py-24` / `Spacing-900`+) separate from the hero.
   - Large statement (`heading-2`, `max-w-[680px]`):
     `One bright room today, quiet enough for slow mornings and ready for the next coast town.`
   - Words start at `25%` opacity of `#11161C` and transition sequentially in reading order to `100%` opacity via `useScroll` + `useTransform` on the section wrapper (plain full opacity under `prefers-reduced-motion`).

6. **Section 05 — Menu Highlights & Location 01 (`#menu`, `#visit`)**
   - **Menu:** Minimal editorial menu (zero cart, zero ordering buttons, zero filter tabs). Side-by-side two-column list on desktop (`Espresso and cold` / `Morning plates`) paired with `menu-drinks.png` (`aspect-[4/3]`), hairline row dividers, `tabular-nums`, realistic non-round Santa Barbara demo pricing:
     - **Espresso and cold** (6 items):
       - `House espresso` — washed citrus and roasted almond — `$4.25`
       - `Oat cortado` — balanced double shot with steamed oat milk — `$5.25`
       - `Clear sky tonic` — bright espresso over tonic water and lemon peel — `$6.25`
       - `Iced vanilla latte` — Madagascar vanilla bean, chilled milk, crisp finish — `$6.50`
       - `Slow cold brew` — steeped 18 hours for cocoa and sweet plum — `$5.50`
       - `Single origin pour over` — rotating light roast brewed to order — `$6.75`
     - **Morning plates** (5 items):
       - `Cardamom knot` — warm laminated dough brushed with citrus glaze — `$5.50`
       - `Sea salt butter croissant` — crisp flaky layers baked each morning — `$4.75`
       - `Ricotta toast` — sourdough, whipped ricotta, lemon zest, honey — `$8.50`
       - `Almond morning cake` — tender slice finished with powdered sugar — `$5.25`
       - `Seasonal fruit bowl` — stone fruit, berries, and mint yogurt — `$7.75`
     - Small honest note beneath the list: `Full seasonal board available daily at the bar.`
   - **Location 01 (`#visit`):** Clean rounded architectural panel on `#F4F8FC` with full-perimeter subtle border, pairing `location-exterior.png` (`aspect-[4/3]`) with Location 01 info:
     - Title: `Sora Coffee, Location 01`
     - Demo address: `510 East Yanonali Street, Santa Barbara, CA 93103` (marked unobtrusively as demo concept address)
     - Hours: `Daily, 7:00 AM to 4:00 PM`
     - Quiet morning note: `Patio seating open. Typical morning 64 to 72°F.`
     - Action: `Open in Google Maps` (external safe query link with `rel="noopener noreferrer"`).

7. **Section 06 — Clear Cerulean Expansion Sheet: `Point 02` (`#next`) + Footer**
   - Outer wrapper drives smooth scroll-linked arrival (`scale: 0.94` to `1` and corner rounding softening gently as the `#1E71BA` plane glides into full width).
   - Solid `#FFFFFF` heading and lead copy directly on `#1E71BA` (WCAG AA `5.09:1`, never translucent dimmed white on blue):
     - Heading (`heading-3`): `Point 02 is taking shape`
     - Pitch copy (`body-3`): `Santa Barbara is our first room, not our last. We are scouting a second bright neighborhood space along the coast and keeping a short list for opening day.`
   - **Dual-mode form inside a crisp `#FFFFFF` inner surface card** (`rounded-2xl bg-white p-6 md:p-8`, builder call for guaranteed WCAG AA contrast across inputs, muted hints, focus rings, and inline errors; `#11161C` ink, `#55606C` muted ink, `#B42318` error ink, `#1E71BA` primary submit button with `#FFFFFF` label):
     - Clean segmented pill switch (`bg-[#F4F8FC] p-1 rounded-full`) with animated sliding thumb: `Opening updates` vs `Share a space`.
     - `Opening updates`: Email (required), First name (optional), button `Notify me`.
     - `Share a space`: Name (required), Email (required), City or neighborhood (required), Space note (required), button `Send space details`.
     - Full client-side validation with specific inline errors (never `window.alert()`).
     - Calm simulated submit confirmation (explicitly noting this is a demo form and no external email was sent, keeping the portfolio experience honest). Includes a clean reset button to submit again or switch modes.
   - **Footer:** Seated at the bottom of the `#1E71BA` sheet behind a subtle hairline divider (`rgba(255, 255, 255, 0.24)`), using solid `#FFFFFF` text for full WCAG AA contrast. Contains `Sora Coffee` wordmark, anchor links (`Story`, `Menu`, `Visit`, `Point 02`), working `Privacy` and `Terms` buttons opening clean accessible modal dialogs (no dead `#` links, no broken SPA server paths), and discreet line: `Fictional brand concept for portfolio presentation, Santa Barbara, California`.

8. **Utility, Deployment, and Ship Completeness**
   - Default Vite `base: '/'` for root domain deployment (noted clearly in README/config so a subpath host can override `base` in one line).
   - Add a `public/_redirects` SPA fallback rule (`/* /index.html 200`) for static hosts like Netlify/Cloudflare Pages so unknown routes cleanly boot React and display the custom branded `404` screen (with `Back to Sora` button returning to `/`).
   - Branded inline SVG favicon (clean minimal sky-horizon arc in `#1E71BA`).
   - Complete `<title>`, meta description, Open Graph tags, and `og:image` set to `/images/hero-interior.png` (with an HTML comment noting to prepend the live `https://` origin once deployed to a custom domain).
   - Skip-to-content link, alt text on every meaningful image, complete interactive states (hover, active, focus, inline error, confirmation).
   - No cookie banner required because the demo sets zero tracking cookies or third-party scripts (explicitly stated inside the Privacy dialog).

## 6. Photography Plan (Generated Locally via Nano Banana)

Generation workflow: During the build phase, dispatch the session's built-in **`image-generator` subagent** (powered by Nano Banana) directly — no external API keys or CLI setup needed. Generate all 6 images to `public/images/`, visually inspect every generated file via `read_file` for baked-in text, warped objects, or off-palette warm/orange tint, and regenerate any shot that misses the brief before wiring it into components. (All photos stay local and cleanly replaceable by the user later.)

Single cohesive art direction: *editorial architectural daylight photography, cool clear Santa Barbara 8:30 AM summer morning light, white plaster walls, pale oak wood, brushed stainless steel, clear ribbed glass, subtle cerulean glazed ceramics, crisp natural window/palm shadows, film-like natural grain, zero text or logos anywhere in frame, zero warm sepia/orange tint.*

| File | Aspect Ratio | Subject |
|---|---|---|
| `hero-interior.png` | `16:9` | Wide sunlit white plaster coffee shop interior, tall steel-framed windows casting crisp morning shadows on pale floor and oak counter, cerulean ceramic cup on sunlit table, clear blue sky outside |
| `chapter-morning.png` | `4:5` | Quiet corner table by a tall white-framed window, morning sunbeams across pale oak, iced latte in ribbed clear glass on soft cerulean saucer |
| `chapter-bar.png` | `4:5` | Minimal brushed-stainless espresso bar against crisp white wall tile, ceramic pour-over dripper, two minimalist cerulean and white stoneware cups |
| `chapter-patio.png` | `4:5` | Small whitewashed outdoor California patio, two minimalist bistro chairs, soft palm/olive leaf shadows on white stucco, sliver of bright blue sky overhead |
| `menu-drinks.png` | `4:3` | Bright overhead-angle still life on white plaster: iced espresso tonic with lemon peel, cortado in white-and-cerulean ceramic, flaky cardamom pastry on pale stoneware |
| `location-exterior.png` | `4:3` | Minimalist white stucco café storefront on a quiet sunny coastal street, tall glass windows reflecting clear blue sky, light wood bench outside, blank clean facade with zero text |

## 7. What's Left to the Builder (Minor Technical Calls)

- Exact npm package versions (`react`, `vite`, `tailwindcss`, `framer-motion` / `motion`, `@phosphor-icons/react`).
- Font loading method: `@fontsource/geist` or Google Fonts `<link>` for `Geist` (`400;500;600`).
- Exact Tailwind CSS v4 vs v3 configuration matching the installed Vite template.
- Internal component file layout and CSS token naming under `src/`.
- Converting generated PNGs to optimized WebP if file sizes are large (optional, provided sharp visual quality is preserved).
- Exact copy refinements for the Privacy/Terms modals (keeping English, sentence case, zero hyphens in prose, zero filler words) and optional `public/images/*.png` → WebP compression if files are large.
- Hosting target defaults to root path (`/`). If deployed later to a subpath (e.g., GitHub Pages `/sora-coffee/`), pass `base` in `vite.config.ts` and prepend the production `https://` origin to `og:image`.
