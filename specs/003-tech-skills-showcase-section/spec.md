# Feature Specification: Tech Skills Showcase Section

**Feature Branch**: `factory/003-tech-skills-showcase-section`

**Created**: 2026-12-11

**Status**: Approved

**Input**: User description: "I need to add a section for all my tech skills. in frontend, back end, CI/CD and work with ai. claude and other. Search for a all possiable tech logos. react nextjs tailwind and all icons possiable then lets create the section." (with clarified preferences in `factory/jobs/003-tech-skills-showcase-section/request.md`).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Explore Full Tech Stack with Official Brand Logos in a Bento Grid (Priority: P1)

As a recruiter, engineering lead, or prospective client visiting Mohamed Reda's portfolio homepage, I want to scan a dedicated **Tech Skills** section positioned between **About** and **Selected Work** that presents his complete 71-technology stack across Frontend, Backend, CI/CD & DevOps, and AI & Agents—each with an authentic, high-contrast vector brand logo, technology name, concise role tag, and featured core-stack highlighting—so I can immediately assess his technical breadth and primary production tools at a glance.

**Why this priority**: Showcasing the complete, logo-rich technology stack across all four domains is the core purpose of the request and delivers immediate hiring/client credibility right after the About introduction.

**Independent Test**: Can be fully tested by loading the homepage, scrolling to `#skills` between About and Selected Work, verifying all 71 technologies across the 4 categories render crisp vector brand logos (zero broken images, zero external network requests for icons), verifying featured flagship technologies are visually highlighted in the bento layout, and verifying monochrome-to-brand-color hover/focus glow interactions maintain high contrast on the dark surface.

**Acceptance Scenarios**:

1. **Given** a visitor scrolls past the **About** section on the homepage, **When** they enter the **Tech Skills** section (`#skills`), **Then** the dark editorial section slides cleanly over the sticky About section (`z-20` over `z-10`) without visual overlap or z-index bleeding, and sits directly above **Selected Work**.
2. **Given** the default **"All"** overview view is active, **When** the bento grid renders, **Then** visitors see a structured showcase covering all 71 technologies across the four domains (22 Frontend, 20 Backend, 14 CI/CD & DevOps, 15 AI & Agents), with flagship core-stack technologies clearly distinguished and every technology card displaying its official brand vector logo, display name, and concise role/ecosystem tag.
3. **Given** a visitor hovers over or focuses a skill tile on a motion-enabled device, **When** the tile enters hover or focus-visible state, **Then** its monochrome logo and subtle surface accent smoothly illuminate to the technology's dark-background-safe brand accent color with a restrained glow border, while dark-branded technologies (such as Next.js, GitHub, Express, Vercel, shadcn/ui, Radix UI, Anthropic, Three.js, Better Auth, Cursor, Ollama, ElevenLabs) remain clearly visible at high contrast on `#090e0c`.
4. **Given** a visitor views the section across mobile (`360px`), small tablet (`768px`), and desktop (`1280px`–`1440px+`) viewports, **When** the bento grid adapts, **Then** tiles flow cleanly across responsive columns with zero horizontal page overflow and readable typography.

---

### User Story 2 - Filter Skills Interactively by Domain with Live Counts (Priority: P1)

As a visitor evaluating specific expertise (such as AI & Agents tooling including Claude and MCP, or Backend architecture), I want to switch between five interactive category filter tabs—**All**, **Frontend**, **Backend**, **CI/CD & DevOps**, and **AI & Agents**—each displaying its accurate live item count badge, so I can focus exclusively on one engineering domain without scrolling through unrelated tools.

**Why this priority**: With 71 technologies across 4 distinct domains, interactive filtering with live counts makes the showcase scannable, structured, and clutter-free.

**Independent Test**: Can be fully tested by clicking or activating each of the 5 filter tabs (`All`, `Frontend`, `Backend`, `CI/CD & DevOps`, `AI & Agents`), verifying the displayed count badge matches the exact number of technologies in that view (`71`, `22`, `20`, `14`, `15`), and verifying only the matching domain's technologies and domain summary appear in the active tab panel.

**Acceptance Scenarios**:

1. **Given** a visitor views the Tech Skills filter bar, **When** the section mounts, **Then** five filter tabs appear in order—**All (71)**, **Frontend (22)**, **Backend (20)**, **CI/CD & DevOps (14)**, and **AI & Agents (15)**—with **All** selected by default and every tab count derived programmatically from the canonical skill dataset.
2. **Given** a visitor clicks the **AI & Agents** tab, **When** the active tab updates, **Then** the panel displays only the 15 AI & Agents technologies (Claude, Claude Code, Anthropic, OpenAI / ChatGPT, Google Gemini, Model Context Protocol (MCP), GitHub Copilot, Cursor, Groq, LangChain, Hugging Face, Ollama, n8n, Perplexity, ElevenLabs) along with a domain summary card.
3. **Given** a visitor clicks **Frontend**, **Backend**, or **CI/CD & DevOps**, **When** each tab activates, **Then** the panel displays exclusively that domain's exact technologies (22 Frontend, 20 Backend, or 14 CI/CD & DevOps) with zero missing or cross-leaked items.
4. **Given** a visitor switches back to **All**, **When** the overview panel renders, **Then** all four domains and all 71 technologies are accessible again without losing layout stability.

---

### User Story 3 - Navigate Directly to Tech Skills via Navbar, Footer & Hash URL (Priority: P2)

As a visitor using the main kinetic navigation menu, the footer links, or a shared `/#skills` URL, I want a dedicated **Skills** navigation entry that smoothly scrolls to and focuses the `#skills` section so I can jump straight to the tech stack from anywhere on the site.

**Why this priority**: Consistent site-wide navigation and deep-link hash support match the portfolio's existing architecture (`About`, `Work`, `Philosophy`, `CV`, `Contact`) and maximize discoverability.

**Independent Test**: Can be fully tested by opening the primary navigation menu to verify sequential links `01` About through `06` Contact (with `02` Skills pointing to `#skills`), clicking `Skills` in both the navbar and footer to verify smooth scrolling to `#skills`, and loading `/#skills` directly to confirm the section scrolls into view on mount.

**Acceptance Scenarios**:

1. **Given** a visitor opens the kinetic navigation menu, **When** they inspect the navigation links, **Then** six links appear in sequential order: `01` About (`#about`), `02` Skills (`#skills`), `03` Work (`#work`), `04` Philosophy (`#philosophy`), `05` CV (`#cv`), and `06` Contact (`#contact`).
2. **Given** a visitor inspects the footer's **Explore** links, **When** they view the page links, **Then** a **Skills** link (`#skills`) appears between **About** and **Work** and smoothly scrolls to `#skills` when clicked.
3. **Given** a visitor navigates directly to `/#skills`, **When** the homepage mounts, **Then** the Tech Skills section scrolls immediately into view cleanly without breaking layout or focus management.

---

### User Story 4 - Keyboard, Screen-Reader & Reduced-Motion Accessibility (Priority: P2)

As a keyboard-only, screen-reader, or motion-sensitive visitor, I want complete keyboard navigation across the filter tabs, clear semantic structure, non-redundant screen-reader announcements for decorative brand icons, WCAG AA contrast across all states, and full respect for `prefers-reduced-motion` so the section is inclusive and comfortable to use.

**Why this priority**: Accessibility and reduced-motion discipline are established portfolio standards across `About`, `Philosophy`, `CvSection`, and `Footer`.

**Independent Test**: Can be fully tested by tabbing to the filter tablist and using ArrowLeft / ArrowRight / Home / End / Enter / Space to switch tabs, verifying `aria-labelledby="skills-heading"`, `role="list"` on skill lists, `aria-hidden="true"` on every decorative brand logo SVG, minimum `44px` interactive tab target heights, WCAG AA contrast ratios on all text and dark-safe brand accent colors, and zero motion transitions when `prefers-reduced-motion: reduce` is enabled.

**Acceptance Scenarios**:

1. **Given** a keyboard user focuses a filter tab trigger, **When** they press ArrowRight, ArrowLeft, Home, or End, **Then** focus and active selection follow WAI-ARIA tablist semantics with visible `focus-visible` outlines and updated `aria-selected` / `aria-controls` attributes.
2. **Given** a screen-reader user traverses the skill grid, **When** each skill item is read, **Then** decorative brand SVGs are hidden from assistive technology (`aria-hidden="true"`), lists expose `role="list"`, and each skill's name and concise role tag are announced cleanly without duplicated icon labels.
3. **Given** a user enables `prefers-reduced-motion: reduce`, **When** they interact with tabs or hover over skill tiles, **Then** transition animations and hover transforms are suppressed via `motion-safe:` utilities while visual state changes remain clear and instant.

---

### Edge Cases

- **Dark brand logos on `#090e0c` background**: Official brand colors for Next.js (`#000000`), GitHub (`#181717`), Express (`#000000`), Vercel (`#000000`), shadcn/ui (`#000000`), Radix UI (`#161618`), Three.js (`#000000`), Better Auth (`#000000`), Cursor (`#000000`), Ollama (`#000000`), ElevenLabs (`#000000`), and dark-navy/forest brands (PostgreSQL, Prisma, Python, C++, CSS, Zod, LangChain, ESLint) would fail contrast on `#090e0c`. Every technology's hover accent color MUST be tuned to a dark-background-safe hex value achieving at least a 4.5:1 WCAG contrast ratio against `#090e0c`.
- **Long technology names on narrow mobile viewports (`360px`)**: Multi-word names such as `Model Context Protocol (MCP)`, `React Testing Library`, `React Hook Form`, `OpenAI / ChatGPT`, and `CI/CD & DevOps` MUST wrap cleanly or use `min-w-0` container rules so zero cards clip or trigger horizontal overflow (`scrollWidth <= clientWidth`).
- **Sticky `<About />` layering**: `<About />` uses `lg:sticky lg:bottom-0 z-10`. Mounting `#skills` directly after `<About />` without `relative z-20` and an opaque `#090e0c` background would cause About to bleed through or overlap Skills on desktop scroll. The `#skills` section MUST enforce `relative z-20` and opaque `bg-[#090e0c]`.
- **Zero external logo network requests & SVG safety**: All 71 logos MUST be bundled local vector components (zero external `<img src="https://...">`, zero CDN icon fetches, zero `dangerouslySetInnerHTML`).
- **Existing test suite compatibility**: Updating `Navbar.tsx` link numbering from `01`–`05` to `01`–`06` shifts `CV` to `"05"` and `Contact` to `"06"`. Existing assertions in `tests/cv.test.ts` MUST be updated accordingly so the entire test suite remains green.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST render a dedicated Tech Skills showcase section (`<section id="skills" aria-labelledby="skills-heading" tabIndex={-1}>`) on the homepage (`src/pages/Index.tsx`) positioned directly between `<About />` and `<SelectedWork />`, layered with `relative z-20` and an opaque `#090e0c` surface so it stacks cleanly over the sticky `<About />` section.
- **FR-002**: System MUST maintain all 71 technologies and 4 category definitions in a single, pure, strongly typed static data module (`src/data/skills.ts`) containing zero runtime side effects, zero untrusted HTML/SVG strings, and exact coverage of all four categories:
  - **Frontend (22)**: React, Next.js, TypeScript, JavaScript, Tailwind CSS, HTML5, CSS, Vite, shadcn/ui, Radix UI, TanStack Query, TanStack Table, Zustand, Nuqs, React Hook Form, Zod, Framer Motion, GSAP, Three.js, next-intl, Figma, React Testing Library.
  - **Backend (20)**: Node.js, NestJS, Spring Boot, Express, Python, Java, C++, Prisma ORM, PostgreSQL, Neon DB, MongoDB, Redis, tRPC, Better Auth, Auth.js, Pusher, Inngest, GraphQL, Firebase, Supabase.
  - **CI/CD & DevOps (14)**: Git, GitHub, GitHub Actions, Docker, Vercel, Cloudflare, Linux, Nginx, Postman, Vitest, Jest, ESLint, pnpm, npm.
  - **AI & Agents (15)**: Claude, Claude Code, Anthropic, OpenAI / ChatGPT, Google Gemini, Model Context Protocol (MCP), GitHub Copilot, Cursor, Groq, LangChain, Hugging Face, Ollama, n8n, Perplexity, ElevenLabs.
- **FR-003**: System MUST provide 5 interactive category filter views via accessible tabs (**All**, **Frontend**, **Backend**, **CI/CD & DevOps**, **AI & Agents**), each displaying a programmatically derived item count badge (`71`, `22`, `20`, `14`, `15`) and switching the visible skill panel without page reload.
- **FR-004**: System MUST render a responsive bento-style grid featuring:
  - Domain summary / editorial context cards (in the **All** overview and per-category views) and visually emphasized flagship/core-stack highlight cards alongside crisp individual skill tiles.
  - Each skill tile displaying its authentic vector brand logo, technology name, and a concise role/ecosystem tag (1–3 words, e.g., `UI Library`, `Full-Stack Framework`, `AI Coding Agent`, `Agent Protocol`) with zero visual clutter.
- **FR-005**: System MUST render an authentic, crisp local vector brand logo for every single one of the 71 technologies with zero external image/CDN requests and zero `dangerouslySetInnerHTML`, sourcing verified brand exports from already-installed icon packs and minimal bespoke inline vector components (`viewBox="0 0 24 24"`) strictly for technologies absent from installed icon packs.
- **FR-006**: System MUST implement a refined monochrome-to-brand-color hover and focus-visible glow interaction on skill tiles matching the portfolio's editorial dark palette (`bg-[#090e0c]`, `stone-100` / `stone-300` typography, `green-200` editorial accents, `border-white/12`, `bg-white/[0.03]`), where every technology's accent hex color is tuned to achieve at least a 4.5:1 WCAG contrast ratio against `#090e0c`.
- **FR-007**: System MUST integrate `#skills` into site navigation and deep-linking:
  - Update `src/components/Navbar.tsx` to include `{ label: "Skills", href: "#skills", number: "02" }` and renumber subsequent entries cleanly (`01` About, `02` Skills, `03` Work, `04` Philosophy, `05` CV, `06` Contact).
  - Update `src/components/ui/footer.tsx` `pageLinks` to include `{ label: "Skills", href: "#skills" }` between About and Work.
  - Handle direct `/#skills` URL hash scrolling on mount via `useLayoutEffect` (matching `Philosophy.tsx` and `CvSection.tsx`).
- **FR-008**: System MUST enforce accessibility and motion safety:
  - Semantic heading hierarchy (`h2#skills-heading` → `h3` category/bento headings).
  - WAI-ARIA tablist keyboard navigation (ArrowLeft, ArrowRight, Home, End, Enter, Space) with minimum `44px` (`min-h-11`) interactive tab targets and visible `focus-visible` outlines.
  - `role="list"` on styled lists and `aria-hidden="true"` on all decorative brand logo SVGs.
  - All hover, glow, and scale/translate transitions guarded with `motion-safe:` utilities for full `prefers-reduced-motion` compliance.
  - Zero horizontal overflow across `360px`–`1440px+` viewports.
- **FR-009**: System MUST NOT introduce any new runtime or dev npm dependencies.
- **FR-010**: System MUST include automated verification in `tests/skills.test.ts` (and update existing navbar number assertions in `tests/cv.test.ts`) executed via `npm test`, verifying:
  - Exact completeness (71 unique skills, exact 4 category counts: 22, 20, 14, 15, zero duplicates, zero placeholder copy).
  - Every skill's `iconKey` maps to a verified vector icon component and every `brandColor` meets >= 4.5:1 WCAG contrast against `#090e0c`.
  - Accessibility, security (zero `dangerouslySetInnerHTML`, zero external image URLs), z-index layering, motion-safety, and navigation integration invariants across `TechSkills.tsx`, `Index.tsx`, `Navbar.tsx`, and `footer.tsx`.
- **FR-011**: System MUST pass `npm run lint`, `npm test`, and `npm run build` with zero errors and zero introduced warnings.

### Key Entities

- **SkillCategoryId**: Closed set of the four domain identifiers (`frontend`, `backend`, `devops`, `ai`), plus the UI filter union (`all | SkillCategoryId`).
- **SkillCategory**: Domain metadata describing each of the 4 pillars (`id`, `label`, `shortLabel`, `eyebrow`, `summary`, `accentColor`).
- **SkillIconKey**: Exhaustive union of all 71 unique icon identifiers, enforcing compile-time parity between the pure skill dataset and the vector icon renderer map.
- **TechSkill**: A single technology record (`id`, `name`, `category`, `roleTag`, `iconKey`, `brandColor`, `featured`), representing one tile in the bento showcase.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Visitors can locate and scan all 71 technologies across all 4 categories with 100% authentic vector brand logos rendered immediately on load (0 broken images, 0 external icon network requests).
- **SC-002**: Visitors can filter the showcase to any single engineering domain (`Frontend`, `Backend`, `CI/CD & DevOps`, `AI & Agents`) or return to `All` in a single click or keyboard interaction, with tab count badges matching visible tile counts 100% of the time (`71`, `22`, `20`, `14`, `15`).
- **SC-003**: Every skill's brand accent color and all section typography meet WCAG AA contrast requirements (>= 4.5:1 for text and tuned brand accents against `#090e0c`), verified automatically by unit tests.
- **SC-004**: Across viewport widths from `360px` to `1440px+`, the section renders with zero horizontal overflow (`0px` overflow) and all interactive filter triggers maintain a minimum `44px` touch target height.
- **SC-005**: Visitors can navigate directly to `#skills` from the primary menu (`02 Skills`), the footer (`Skills`), or a direct `/#skills` URL in 1 interaction, with 100% of automated tests, linting, and production build checks passing.

## Assumptions

- The existing portfolio homepage (`src/pages/Index.tsx`) remains a single-page vertical flow using Lenis smooth scrolling (`scrollToHashTarget`) and dark editorial styling (`#090e0c`, `stone-100`, `green-200`).
- Existing CV content (`src/data/cv.ts` and `CvSection.tsx`) remains intact and focused on the downloadable ATS resume; the new `#skills` section serves as the dedicated, interactive visual showcase of Mohamed Reda's full engineering and AI toolkit.
- Skill data is static and curated in source control; no backend API, database, or CMS is required.
- All required UI primitives (`Tabs`, `Badge`, `Card`, `Separator`) and icon libraries (`react-icons`, `lucide-react`) are already present in the repository with zero new package installations needed.
