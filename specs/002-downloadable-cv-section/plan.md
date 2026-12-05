# Implementation Plan: Downloadable CV Section

**Branch**: `factory/002-downloadable-cv-section` | **Date**: 2026-12-05 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/002-downloadable-cv-section/spec.md`

## Summary

Add a dedicated, accessible, responsive **Downloadable CV Section** (`#cv`) to Mohamed Reda Ali's portfolio homepage, built with shadcn/ui components (`Card`, `Tabs`, `Badge`, `Separator`, `Button`), backed by a strongly typed single-source-of-truth data module (`src/data/cv.ts`), wired into the kinetic navigation menu (`Navbar.tsx`) and `Footer.tsx`, and paired with a clean, print-ready, selectable-text ATS PDF (`public/Mohamed-Reda-Ali-CV.pdf`) generated reproducibly via a zero-dependency Python 3 script (`scripts/generate-cv-pdf.py`).

## Technical Context

**Language/Version**: TypeScript `~6.0.3` (strict, `verbatimModuleSyntax: true`, `erasableSyntaxOnly: true`), React `19.3.1`, Python `3.12` (for offline PDF generation script)  
**Primary Dependencies**: `tailwindcss` `^4.3.4`, `radix-ui` `^1.8.1`, `@radix-ui/react-slot` `^1.5.0`, `class-variance-authority` `^0.7.1`, `clsx` `^2.1.1`, `tailwind-merge` `^3.7.0`, `lucide-react` `^1.69.0`, `lenis` `^1.3.27` (zero new npm packages required)  
**Storage**: Static TypeScript data module (`src/data/cv.ts`) and static PDF asset (`public/Mohamed-Reda-Ali-CV.pdf`)  
**Testing**: Node.js built-in test runner (`npm test` → `node --test tests/*.test.ts`), ESLint (`npm run lint`), TypeScript + Vite build (`npm run build` → `tsc -b && vite build`)  
**Target Platform**: Modern web browsers (desktop, tablet, mobile 375px+)  
**Project Type**: Single-page web application (Vite + React)  
**Performance Goals**: Zero new runtime npm dependencies; static PDF < 100 KB; instant client-side tab switching; no layout shift or horizontal overflow  
**Constraints**: Must obey `eslint-plugin-react-refresh` (export only React components from UI primitive modules), `verbatimModuleSyntax` (`import type` for types), `erasableSyntaxOnly` (no TS `enum`), WCAG AA contrast, and `prefers-reduced-motion`  
**Scale/Scope**: 1 homepage section, 4 new shadcn/ui primitive files, 1 data module, 1 PDF generator script, 1 static PDF asset, 3 minimal integration edits (`Index.tsx`, `Navbar.tsx`, `footer.tsx`), 1 test suite (`tests/cv.test.ts`)

## Constitution Check

*GATE: Checked prior to Phase 1 design and re-checked post-design.*

The repository's `.specify/memory/constitution.md` is currently an uncustomized Spec Kit template; therefore we enforce the repository's concrete engineering standards observed in `package.json`, `tsconfig.app.json`, `eslint.config.js`, `components.json`, and existing tests (`tests/*.test.ts`):
- **Single Source of Truth**: All CV content lives in `src/data/cv.ts` and is mirrored accurately in `public/Mohamed-Reda-Ali-CV.pdf`.
- **Zero Unnecessary Dependencies**: Reuse already-installed `radix-ui`, `class-variance-authority`, `clsx`, `tailwind-merge`, and `lucide-react`; add zero new npm packages.
- **Testability & Verification**: Add deterministic automated tests in `tests/cv.test.ts` covering data completeness, URL safety, accessibility invariants, and PDF binary/text integrity.
- **Strict TypeScript & Lint Compliance**: Pass `npm run lint`, `npm test`, and `npm run build` with zero errors.

## Project Structure

### Documentation (this feature)

```text
specs/002-downloadable-cv-section/
├── spec.md                    # Feature specification (zero clarifications pending)
├── plan.md                    # This implementation plan
├── data-model.md              # TypeScript schema & PDF structure specification
├── tasks.md                   # Dependency-ordered implementation tasks
└── checklists/
    └── requirements.md        # Specification quality checklist
```

### Source Code (repository root)

```text
public/
└── Mohamed-Reda-Ali-CV.pdf        # Generated print-ready ATS PDF (PDF 1.4, selectable text, URI links)

scripts/
└── generate-cv-pdf.py             # Zero-dependency Python 3 PDF 1.4 generator script

src/
├── components/
│   ├── Navbar.tsx                 # [EDIT] Add { label: "CV", href: "#cv", number: "04" }, renumber Contact to "05"
│   ├── cv/
│   │   └── CvSection.tsx          # [NEW] Main CV section (#cv) using shadcn/ui Card, Tabs, Badge, Separator, Button
│   └── ui/
│       ├── button.tsx             # [REUSE] Existing shadcn/ui Button (supports asChild)
│       ├── badge.tsx              # [NEW] shadcn/ui Badge (radix-vega style, internal cva)
│       ├── card.tsx               # [NEW] shadcn/ui Card family (Card, CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter)
│       ├── footer.tsx             # [EDIT] Add { label: "CV", href: "#cv" } to pageLinks
│       ├── separator.tsx          # [NEW] shadcn/ui Separator (radix-ui SeparatorPrimitive)
│       └── tabs.tsx               # [NEW] shadcn/ui Tabs (radix-ui TabsPrimitive)
├── data/
│   └── cv.ts                      # [NEW] Strongly typed CV data module (verbatim content from request.md)
└── pages/
    └── Index.tsx                  # [EDIT] Mount <CvSection /> between <Philosophy /> and <Bookademo3 />

tests/
└── cv.test.ts                     # [NEW] Automated data, accessibility, navigation, and PDF integrity tests
```

**Structure Decision**: Matches the existing single-project Vite/React layout (`src/components/<feature>/`, `src/components/ui/`, `src/data/`, `public/`, `tests/`). Feature UI components live in `src/components/cv/`, reusable shadcn/ui primitives live in `src/components/ui/`, and the static downloadable PDF lives in `public/` so Vite serves it at `/Mohamed-Reda-Ali-CV.pdf`.

## Architecture & Design Decisions

### 1. shadcn/ui Component Strategy (`radix-vega` Convention)
- **Reuse**: `src/components/ui/button.tsx` (`Button` with `asChild` for `<a>` download/open links).
- **Add** (all using `cn` from `@/lib/utils`, `data-slot="..."` attributes, and exporting only React components so `eslint-plugin-react-refresh` passes cleanly):
  - `src/components/ui/card.tsx`: `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`.
  - `src/components/ui/badge.tsx`: `Badge` with `default`, `secondary`, `outline`, and `accent` variants via internal `cva(...)`.
  - `src/components/ui/separator.tsx`: `Separator` wrapping `Separator as SeparatorPrimitive` from `"radix-ui"`.
  - `src/components/ui/tabs.tsx`: `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` wrapping `Tabs as TabsPrimitive` from `"radix-ui"`.

### 2. Editorial Visual & Layout Integration
- **Section Container**: `<section ref={sectionRef} id="cv" aria-labelledby="cv-heading" tabIndex={-1} className="dark relative z-20 border-t border-white/15 bg-[#090e0c] px-6 py-24 font-sans text-stone-100 selection:bg-green-200 selection:text-stone-950 focus:outline-none md:px-10 md:py-32">`.
  - Applying `.dark` scopes shadcn CSS variables (`--card`, `--card-foreground`, `--muted`, `--border`, `--primary`, `--secondary`) to dark mode while preserving the portfolio's signature `#090e0c` surface and `green-200` editorial accents from `Philosophy.tsx`.
- **Two-Column Editorial Grid**: `mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16` (consistent with `About` and `Philosophy`).
  - **Left Column (`lg:sticky lg:top-24 lg:self-start`)**:
    - Section heading `h2#cv-heading`: `Curriculum` + `vitae.` (`text-green-200`).
    - Persistent shadcn `Card` showing:
      - Full name (`Mohamed Reda Ali`), role subtitle (`Front-End & Full-Stack Developer`), location (`Dakhlyia – Mansoura`).
      - Professional summary paragraph.
      - `Separator`.
      - Compact contact strip (clickable `mailto:`, `tel:`, LinkedIn, GitHub links with `lucide-react` icons and `min-h-11` touch targets).
      - Action bar: Primary **Download CV** (`<Button asChild>` wrapping `<a href="/Mohamed-Reda-Ali-CV.pdf" download="Mohamed-Reda-Ali-CV.pdf">` with `Download` icon) + Secondary **Open PDF** (`<Button asChild variant="outline">` wrapping `<a href="/Mohamed-Reda-Ali-CV.pdf" target="_blank" rel="noopener noreferrer">` with `ExternalLink` icon).
  - **Right Column**:
    - shadcn `Tabs` (`defaultValue="experience"`) with responsive wrapping `TabsList` containing 3 triggers (`Experience & Education`, `Technical Skills`, `Projects & Activities`).
    - **Experience & Education Tab**:
      - `Card` for **Omnexa** (`Jul 2026 – Oct 2026`, Frontend Developer Intern): `Badge` list of all 9 skills, `Separator`, and `<ul role="list">` of all 5 "What I Learnt" accomplishments.
      - `Card` for **Mansoura University** (`Oct 2022 – Jul 2026`): `Badge` for `Grade: Good`, degree title (`Computer Science`), and `<ul role="list">` of all 4 academic highlights.
    - **Technical Skills Tab**:
      - `Card` for **Front-End** (5 labeled subgroups: Programming, Frameworks & Libraries, Database, UI/UX & Tools, Testing & DevTools — each rendered as wrapping `Badge` chips).
      - `Card` for **Back-End** (3 labeled subgroups: Programming, Frameworks, Database).
      - `Card` for **Version Control & Communication** (Git/GitHub badges + Communication description).
    - **Projects & Activities Tab**:
      - `Card`s for **DevReview-AI (AI Code Review System from GitHub)** and **Rawad - رواد**, each with Live Preview & GitHub `Button` links (`target="_blank" rel="noopener noreferrer"`) and `<ul role="list">` of all key features.
      - `Card` for **Extracurricular Activities** (Mega Team MU, CAT Reloaded MU) and **Personal Skills** (4 skills with organization context badges).

### 3. Reproducible Zero-Dependency ATS PDF Generator (`scripts/generate-cv-pdf.py`)
- Uses Python 3 standard library only (`pathlib`, `textwrap`) to emit a valid, multi-page-capable **PDF 1.4** document at `public/Mohamed-Reda-Ali-CV.pdf`.
- Uses standard built-in Type 1 fonts (`Helvetica`, `Helvetica-Bold`, `Helvetica-Oblique`) so every PDF viewer and ATS parser renders and extracts text reliably with zero external font or package dependencies.
- Keeps page content streams as clean plain-text PDF operators (`BT ... Tf ... Td (...) Tj ET`) so:
  - ATS systems extract clean reading-order text.
  - `tests/cv.test.ts` can directly assert every section heading, contact detail, skill, project, and accomplishment in the generated PDF bytes.
- Includes real clickable PDF link annotations (`/Subtype /Link` with `/URI` actions) for Email, LinkedIn, GitHub, DevReview-AI, and Rawad.
- Normalizes `Dakhlyia – Mansoura` and renders `Rawad` in clean ASCII (WinAnsi) inside the PDF while keeping `Rawad - رواد` in the UTF-8 web UI.

### 4. Verification Strategy
- `tests/cv.test.ts` (run via `npm test`):
  1. Verifies `cvData` completeness: contact details, summary, education (4 highlights), Omnexa experience (9 skills, 5 highlights), technical skills (Front-End 5 groups, Back-End 3 groups, Version Control, Communication), 2 extracurriculars, 2 projects (3 + 5 features), 4 personal skills.
  2. Verifies all URLs use allowed schemes (`https:`, `mailto:`, `tel:`, or `/Mohamed-Reda-Ali-CV.pdf`) and no placeholder text exists.
  3. Verifies component & integration invariants via source inspection: `id="cv"`, `aria-labelledby="cv-heading"`, `download="Mohamed-Reda-Ali-CV.pdf"`, `rel="noopener noreferrer"`, `#cv` in `Navbar.tsx` and `footer.tsx`, and `<CvSection` in `Index.tsx`.
  4. Verifies `public/Mohamed-Reda-Ali-CV.pdf` exists, is > 2 KB and < 100 KB, begins with `%PDF-1.4`, contains `xref` and `%%EOF`, and contains selectable text for all major CV sections and entities.
- Full verification gates: `npm test`, `npm run lint`, and `npm run build`.

## Complexity Tracking

No constitution violations; zero new npm dependencies and minimal footprint.
