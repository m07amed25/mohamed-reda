# Philosophy Section — Dark Architectural Editorial Redesign

**Date:** 2026-12-03  
**Size:** Small change (single self-contained portfolio section)  
**Scope:** `src/components/philosophy/Philosophy.tsx`, removal of `src/components/philosophy/philosophy.css`

## Intent & Why

The current Philosophy section breaks visual cohesion between `SelectedWork` (`#090e0c`) and `Contact` (`bg-stone-50`) with a bright lime (`#dcf9b9`) background, a chamfered dark orbital-spirograph art box, and casual principle rows that link to Rawad twice. Redesigning it as a minimal dark editorial section elevates the portfolio's tone for clients and hiring managers while restoring a clean **Dark → Light → Dark → Light → Dark** page cadence.

## Goals, Non-Goals & Anti-Goals

- **Goals:** Match the restrained typographic grid of `About` and `Contact` on the `#090e0c` surface from `SelectedWork`; tighten the copy to a senior engineering voice; eliminate duplicate project links; replace 320 lines of bespoke CSS with Tailwind v4 utilities; ensure accessible contrast, focus rings, touch targets, and reduced-motion compliance.
- **Non-Goals:** Changing `Navbar`, `SelectedWork`, `About`, `Contact`, or adding new third-party dependencies.
- **Anti-Goals:** Decorative widgets, glowing graphics, heavy scroll-jacking animations, or generic marketing buzzwords.

## Constraints

- Preserve `#philosophy` anchor ID, `tabIndex={-1}`, `aria-labelledby="philosophy-heading"`, and the `useLayoutEffect` hash scroll sync for deep-linking from `Navbar`.
- Maintain WCAG AA+ contrast on `#090e0c`, 44px (`min-h-11`) interactive tap targets, and `prefers-reduced-motion` support via `<MotionConfig reducedMotion="user">` from `motion/react`.
- Follow `react-best-practices` (hoisted static data and animation constants, direct imports, zero unnecessary effects).

## Approaches Considered

1. **Dark Architectural Editorial (`#090e0c`, 2-column grid, `01–03` index) — Chosen**
   - Continues `SelectedWork`'s dark surface across a hairline divider (`border-white/15`), mirrors `About`/`Contact`'s `max-w-7xl` `2fr / 3fr` grid, removes the orbit art box and Lucide row icons, and uses `01 / 02 / 03` tabular indices with `text-green-200` accents.
   - *Trade-off:* Two consecutive dark sections (`SelectedWork` → `Philosophy`), framing Philosophy as a calm epilogue to the work rather than a bright contrast break.
   - *Why chosen:* Restores the portfolio's Dark/Light rhythm and removes the primary sources of visual clutter using existing design tokens.
2. **Swiss Editorial Print Spread (light neutral tint, 3-column grid)**
   - Quiet paper-neutral light surface (`bg-stone-100`) with a 3-column grid.
   - *Trade-off:* Places two light sections back-to-back before Contact (`bg-stone-50`).
3. **Minimalist Split with Quiet Hairline Linework**
   - Retains a subtle monochrome 1px geometric diagram beside the heading.
   - *Trade-off:* Less minimal than pure typography and layout.

## Agreed Design Decisions

- **Surface & Palette:** `bg-[#090e0c]`, primary text `text-stone-100`, body text `text-stone-300`, accent `text-green-200`, hairline rules `border-white/15`, selection `selection:bg-green-200 selection:text-stone-950`.
- **Layout:** `max-w-7xl` container, `lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]` with sticky left intro on desktop (`lg:sticky lg:top-28 lg:self-start`) and hairline-divided ordered list (`<ol>`) on the right.
- **Refined Copy & Links:**
  - Eyebrow: `03 / Philosophy`
  - Heading: `Built around` / `the work.` (`the work.` in `text-green-200`)
  - Lead: *"Good software starts with how people actually work—and where friction slows them down. I focus on clear interfaces, durable architecture, and automation that keeps people in control."*
  - **01 — Meet users inside their workflow:** *"Tools earn adoption when they remove context switching. In Code Catch, AI review findings and suggested fixes live directly inside the GitHub pull request—right where teams already discuss and merge code."* → `Code Catch ↗`
  - **02 — Make accessibility structural:** *"Inclusive design belongs in the data model, not an afterthought. Rawad lets teachers attach sign-language videos to individual exam questions so students can follow along seamlessly during timed assessments."* → `Rawad ↗`
  - **03 — Automate repetition, preserve judgment:** *"Software should absorb predictable overhead and hand nuanced decisions back to people—from automated background checks and objective grading to clean boundaries that keep systems easy to test and extend."* *(No duplicate project link.)*
- **Motion:** Restrained `motion/react` `whileInView` entrance (`opacity: 0 → 1`, `y: 12 → 0`, `viewport={{ once: true, amount: 0.2 }}`) wrapped in `<MotionConfig reducedMotion="user">`.
- **Styling Cleanup:** Delete `src/components/philosophy/philosophy.css` and rely purely on Tailwind v4 utilities.

## Left to the Builder

- Fine-tuning vertical padding, responsive breakpoints (`sm`/`md`/`lg`), hover/focus micro-interactions on external links, and verifying build, lint, tests, and live visual rendering in the browser.
