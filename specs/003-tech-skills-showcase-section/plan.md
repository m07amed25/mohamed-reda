# Implementation Plan: Tech Skills Showcase Section

**Branch**: `factory/003-tech-skills-showcase-section` | **Date**: 2026-12-11 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/003-tech-skills-showcase-section/spec.md`

## Summary

Build an interactive **Tech Skills Showcase Section** (`#skills`) mounted on the portfolio homepage (`src/pages/Index.tsx`) between `<About />` and `<SelectedWork />`, layered cleanly at `relative z-20` over the sticky `<About />` section. All 71 technologies across **Frontend (22)**, **Backend (20)**, **CI/CD & DevOps (14)**, and **AI & Agents (15)** live in a pure, strongly typed static data module (`src/data/skills.ts`) and render authentic local vector brand logos (`63` from `react-icons/si`, `1` from `react-icons/fa6`, `1` from `react-icons/ri`, and `6` bespoke inline SVG components in `src/components/skills/brand-icons.tsx`) with zero external image requests, zero `dangerouslySetInnerHTML`, and zero new npm dependencies. Visitors filter across 5 accessible Radix UI tabs (`All`, `Frontend`, `Backend`, `CI/CD & DevOps`, `AI & Agents`) with programmatically derived live counts, exploring a responsive editorial dark bento grid (`#090e0c`, `stone-100`, `green-200`) with dark-background-safe monochrome-to-brand-color hover/focus glow (`>= 4.5:1` WCAG AA contrast), full `prefers-reduced-motion` compliance, site-wide navigation updates (`Navbar.tsx` `01`–`06` and `footer.tsx`), and comprehensive automated tests (`tests/skills.test.ts` + updated `tests/cv.test.ts`).

## Technical Context

**Language/Version**: TypeScript ~6.0.3 (`erasableSyntaxOnly: true`, `verbatimModuleSyntax: true`, ES2023 target) + React 19.3.1  
**Primary Dependencies**: `radix-ui` 1.8.1 (via existing `src/components/ui/tabs.tsx`), `react-icons` 5.7.0 (`si`, `fa6`, `ri`), `lucide-react` 1.69.0, Tailwind CSS 4.3.4, Vite 8.3.6 — **zero new npm dependencies**  
**Storage**: N/A (static strongly typed TypeScript module `src/data/skills.ts`)  
**Testing**: Node native test runner (`npm test` -> `node --test tests/*.test.ts`), ESLint (`npm run lint`), TypeScript + Vite production build (`npm run build` -> `tsc -b && vite build`)  
**Target Platform**: Modern desktop & mobile web browsers (`360px`–`1440px+` viewports)  
**Project Type**: Single-page React + Vite portfolio web application  
**Performance Goals**: Instant client-side tab switching (<16ms render), zero external logo network requests, crisp inline/bundled vector icons, zero layout shift (`CLS = 0`)  
**Constraints**: Zero new npm dependencies; zero external CDN logo fetches; zero `dangerouslySetInnerHTML`; WCAG AA contrast (`>= 4.5:1`) for all text and dark-safe brand colors against `#090e0c` and `#151a18`; `relative z-20` stacking over sticky `<About />`; full `prefers-reduced-motion` compliance via `motion-safe:` utilities; zero horizontal overflow across `360px`–`1440px+`  
**Scale/Scope**: 4 engineering domains, 5 filter tabs, 71 technologies, 4 new source files, 3 edited integration files, 1 new test file, 1 updated test file

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Note: `.specify/memory/constitution.md` currently contains template placeholders; therefore, this plan enforces the repository's established engineering standards (verified against `package.json`, `tsconfig.app.json`, `CvSection.tsx`, `Philosophy.tsx`, and `tests/cv.test.ts`):

- **Zero New Dependencies**: PASS — reuses installed `react-icons` 5.7.0, `radix-ui` 1.8.1, `lucide-react`, Tailwind CSS v4, and existing shadcn/ui `Tabs` / `Badge` primitives.
- **TypeScript 6 & ESLint Strictness**: PASS — no `enum`s (`erasableSyntaxOnly`), explicit `import type` (`verbatimModuleSyntax`), clean React Fast Refresh boundaries (non-component data/maps separated from React component exports).
- **Security & Zero Injection**: PASS — pure static data module, static JSX SVG geometry only, zero `dangerouslySetInnerHTML`, zero external CDN image URLs.
- **Accessibility & Motion Safety**: PASS — WAI-ARIA Radix UI Tabs, `id="skills"`, `aria-labelledby="skills-heading"`, `tabIndex={-1}`, `role="list"`, `aria-hidden="true"` on decorative icons, `min-h-11` targets, `focus-visible` outlines, `motion-safe:` transitions, WCAG AA `>= 4.5:1` contrast mathematically tested.
- **Test-Backed Quality Gates**: PASS — `tests/skills.test.ts` + updated `tests/cv.test.ts`, verified by `npm test`, `npm run lint`, and `npm run build`.

Post-Phase 1 Re-Check: All gates remain PASS with zero violations or complexity exceptions.

## Project Structure

### Documentation (this feature)

```text
specs/003-tech-skills-showcase-section/
├── spec.md                    # Feature specification (FR-001–FR-011, US1–US4, SC-001–SC-005)
├── plan.md                    # This implementation plan
├── research.md                # Verified 71-icon registry, WCAG contrast audit, architecture decisions
├── data-model.md              # Canonical TypeScript types, constrained fields, state transitions
├── quickstart.md              # End-to-end verification and manual QA scenarios
├── checklists/
│   └── requirements.md        # Specification quality validation checklist
└── tasks.md                   # Dependency-ordered, traceable implementation tasks
```

### Source Code (repository root)

```text
src/
├── data/
│   └── skills.ts                            # NEW: Pure TS dataset (4 categories, 71 skills, helpers)
├── components/
│   ├── skills/
│   │   ├── brand-icons.tsx                  # NEW: 6 bespoke inline brand SVGs (viewBox="0 0 24 24")
│   │   ├── skill-icons.tsx                  # NEW: Exhaustive SkillIconKey -> SVG component registry
│   │   ├── tech-skills.css                  # NEW: Scoped --skill-accent monochrome-to-brand glow rules
│   │   └── TechSkills.tsx                   # NEW: #skills editorial bento showcase + 5 Radix UI tabs
│   ├── Navbar.tsx                           # EDIT: Add 02 Skills (#skills), renumber 01–06
│   └── ui/
│       └── footer.tsx                       # EDIT: Add Skills (#skills) to pageLinks
└── pages/
    └── Index.tsx                            # EDIT: Mount <TechSkills /> between <About /> and <SelectedWork />

tests/
├── skills.test.ts                           # NEW: Data completeness, icon parity, WCAG contrast, a11y/security invariants
└── cv.test.ts                               # EDIT: Update Navbar number assertions (CV -> "05", Contact -> "06")
```

**Structure Decision**: Follows the exact modular layout established by `src/components/cv/` + `src/data/cv.ts` and `src/components/philosophy/`, separating pure testable data (`src/data/skills.ts`) from bespoke SVG components (`brand-icons.tsx`), exhaustive icon mapping (`skill-icons.tsx`), scoped CSS accent glow (`tech-skills.css`), and the section UI (`TechSkills.tsx`).

## Visual & Interaction Architecture

### Section Shell & Stacking
- Root element: `<section ref={sectionRef} id="skills" aria-labelledby="skills-heading" tabIndex={-1} className="dark relative z-20 border-t border-white/15 bg-[#090e0c] px-6 py-24 font-sans text-stone-100 selection:bg-green-200 selection:text-stone-950 focus:outline-none md:px-10 md:py-32">`.
- Hash scroll handling: `useLayoutEffect` checking `window.location.hash === "#skills"` and invoking `sectionRef.current?.scrollIntoView({ behavior: "instant" })` (matching `Philosophy.tsx` and `CvSection.tsx`).

### Header & Filter Controls
- Editorial section header (`max-w-7xl mx-auto`):
  - Eyebrow label (`Technical Stack`) in `text-xs font-semibold tracking-widest text-green-200 uppercase`.
  - Display heading `<h2 id="skills-heading">` (`Tech` + `<span className="text-green-200">skills.</span>`) matching the portfolio's `text-5xl sm:text-6xl xl:text-7xl font-bold tracking-[-0.04em]`.
  - Concise editorial lead paragraph + compact right-aligned summary stat strip (`71` Technologies / `4` Core Domains / `AI-Native` Workflow) cleanly integrated on desktop and stacked cleanly on mobile.
- Filter bar using existing `@/components/ui/tabs` (`Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`):
  - 5 tabs: `All` (`71`), `Frontend` (`22`), `Backend` (`20`), `CI/CD & DevOps` (`14`), `AI & Agents` (`15`).
  - Each `TabsTrigger` includes a subtle domain icon (`aria-hidden="true"`), label, and tabular-nums count badge (`tabular-nums`), minimum height `min-h-11` (`44px`), clean wrapping (`flex-wrap`) with zero horizontal overflow at `360px`.

### Bento Grid Layout
- **`All` Overview Tab (`value="all"`)**:
  - Top **4-Pillar Bento Overview Row** (`grid gap-4 sm:grid-cols-2 xl:grid-cols-4`): 4 editorial domain highlight cards displaying each category's eyebrow (`01 / Interface` .. `04 / Intelligence`), title, live count badge, 1-sentence domain summary, and a mini-strip of its flagship core brand logos.
  - Below the summary row, **4 Grouped Domain Bento Panels** (`flex flex-col gap-10`): each category displays a crisp header bar (`h3` + count + divider) followed by a responsive bento grid (`grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5`, or `grid-cols-1 min-[360px]:grid-cols-2`) of skill tiles, with featured flagship skills subtly accented (`Core` dot/tag + gentle top-edge accent highlight).
- **Single-Category Tabs (`frontend`, `backend`, `devops`, `ai`)**:
  - Focused **Bento Domain Hero Card** spanning full width (`border-white/12 bg-white/[0.03] rounded-2xl p-6`) displaying the domain's eyebrow, `h3` title, description, skill count badge, and highlighted Core Stack pills.
  - Responsive **Skill Tile Bento Grid** (`grid grid-cols-1 min-[360px]:grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5`) displaying exclusively that domain's technologies, featured items ordered first.

### Monochrome-to-Brand-Color Hover/Focus Glow (`src/components/skills/tech-skills.css`)
- Each skill tile renders as a `<li className="skill-tile group ...">` with `style={{ "--skill-accent": skill.brandColor } as CSSProperties}`:
  - At rest: Logo icon sits inside a `size-10` rounded-lg emblem container (`border-white/10 bg-white/[0.04] text-stone-300`), title in `text-stone-100`, concise `roleTag` in `text-stone-400`.
  - On `:hover` or `:focus-within` (and keyboard focus):
    - Logo color transitions to `var(--skill-accent)`.
    - Emblem container background and border softly illuminate via `color-mix(in srgb, var(--skill-accent) 14%, transparent)` and `color-mix(in srgb, var(--skill-accent) 45%, transparent)`.
    - Tile border tints gently to `color-mix(in srgb, var(--skill-accent) 38%, rgba(255,255,255,0.12))` with a soft radial top-left ambient glow (`opacity: 0 -> 1`).
    - All color, opacity, shadow, and subtle `translateY(-2px)` transitions are wrapped in `@media (prefers-reduced-motion: no-preference)` (and Tailwind `motion-safe:`), ensuring zero motion when `prefers-reduced-motion: reduce` is active.

## Complexity Tracking

No constitution violations or architectural complexity exceptions exist; table omitted.
