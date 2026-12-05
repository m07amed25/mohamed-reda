---
description: "Dependency-ordered implementation tasks for Downloadable CV Section"
---

# Tasks: Downloadable CV Section

**Input**: Design documents from `/specs/002-downloadable-cv-section/`  
**Prerequisites**: `plan.md`, `spec.md`, `data-model.md`

**Organization**: Tasks are grouped by phase and user story so each increment is independently testable and traceable to functional requirements (`FR-001`–`FR-012`).

## Phase 1: Foundational Primitives & Data Layer

**Purpose**: Create the typed CV data module and the required shadcn/ui component primitives (reusing existing `Button` and installed `radix-ui` / `class-variance-authority` packages with zero new npm dependencies).

- [ ] T001 Create strongly typed CV data module with full verbatim content from `request.md` (normalizing `Dakhlyia – Mansoura`) in `src/data/cv.ts` (`FR-002`, `FR-012`)
- [ ] T002 [P] Create shadcn/ui `Card` primitives (`Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`) in `src/components/ui/card.tsx` (`FR-005`)
- [ ] T003 [P] Create shadcn/ui `Badge` primitive with internal `cva` variants (react-refresh compliant) in `src/components/ui/badge.tsx` (`FR-005`)
- [ ] T004 [P] Create shadcn/ui `Separator` primitive using `radix-ui` in `src/components/ui/separator.tsx` (`FR-005`, `FR-012`)
- [ ] T005 [P] Create shadcn/ui `Tabs` primitives (`Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`) using `radix-ui` in `src/components/ui/tabs.tsx` (`FR-005`, `FR-012`)

**Checkpoint**: All shadcn/ui primitives and `src/data/cv.ts` compile cleanly under `tsc -b`.

---

## Phase 2: User Story 1 — Download & Preview ATS-Ready CV PDF (Priority: P1) 🎯 MVP

**Goal**: Generate a crisp, print-ready, selectable-text ATS PDF at `public/Mohamed-Reda-Ali-CV.pdf` containing all CV sections and clickable URI links.

**Independent Test**: Run `python scripts/generate-cv-pdf.py`, confirm `public/Mohamed-Reda-Ali-CV.pdf` is created, valid PDF 1.4 (`%PDF-1.4` ... `xref` ... `%%EOF`), < 100 KB, and contains selectable text for all CV sections.

- [ ] T006 [US1] Create zero-dependency Python 3 ATS PDF 1.4 generator script in `scripts/generate-cv-pdf.py` covering Header/Contact, Summary, Experience (Omnexa), Education (Mansoura University), Technical Skills, Projects (DevReview-AI, Rawad), Extracurricular Activities, and Personal Skills with clickable URI link annotations (`FR-003`)
- [ ] T007 [US1] Execute `scripts/generate-cv-pdf.py` to generate `public/Mohamed-Reda-Ali-CV.pdf` and verify output file validity and readability (`FR-003`)

**Checkpoint**: `public/Mohamed-Reda-Ali-CV.pdf` exists and is downloadable at `/Mohamed-Reda-Ali-CV.pdf`.

---

## Phase 3: User Story 2 & User Story 4 — Structured On-Page CV Section with shadcn/ui & Full Accessibility (Priority: P1/P2)

**Goal**: Build `CvSection.tsx` using shadcn/ui `Card`, `Tabs`, `Badge`, `Separator`, and `Button` with editorial dark styling, responsive layout, keyboard/screen-reader accessibility, `prefers-reduced-motion` guards, and direct Download CV + Open PDF actions.

**Independent Test**: Render `CvSection` on the homepage, verify all CV sections render accurately across the 3 tabs and sticky profile card, verify Download/Open PDF links, and verify keyboard navigation + responsive layout at 375px, 768px, and 1440px.

- [ ] T008 [US2] [US4] Implement `src/components/cv/CvSection.tsx` with:
  - `<section id="cv" aria-labelledby="cv-heading" tabIndex={-1}>` and `useLayoutEffect` `#cv` hash scroll handling (`FR-001`, `FR-007`)
  - Editorial two-column layout (`bg-[#090e0c]` + `.dark` shadcn token scope, `green-200` accents) (`FR-008`)
  - Persistent profile/summary `Card` with clickable contact links (`mailto:`, `tel:`, LinkedIn, GitHub) and shadcn `<Button asChild>` actions for **Download CV** (`download="Mohamed-Reda-Ali-CV.pdf"`) and **Open PDF** (`target="_blank" rel="noopener noreferrer"`) (`FR-004`, `FR-006`)
  - shadcn `Tabs` (`Experience & Education`, `Technical Skills`, `Projects & Activities`) displaying all `cvData` entries using `Card`, `Badge`, `Separator`, semantic headings, `role="list"`, `min-h-11` targets, `focus-visible` outlines, and `motion-safe:` animation guards (`FR-005`, `FR-006`, `FR-009`)

**Checkpoint**: `CvSection` renders the complete CV cleanly with shadcn/ui components and full accessibility.

---

## Phase 4: User Story 3 — Homepage Integration & Site Navigation Anchors (Priority: P2)

**Goal**: Mount `CvSection` on the homepage and expose `#cv` in both the primary kinetic navigation menu and the site footer.

**Independent Test**: Open the navigation menu to see `04 CV` (`#cv`) and `05 Contact` (`#contact`), click `CV` to scroll smoothly to `#cv`, and verify `#cv` is also linked in the footer.

- [ ] T009 [US3] Mount `<CvSection />` between `<Philosophy />` and `<Bookademo3 />` in `src/pages/Index.tsx` (`FR-001`)
- [ ] T010 [P] [US3] Add `{ label: "CV", href: "#cv", number: "04" }` and update Contact to `"05"` in `src/components/Navbar.tsx` (`FR-007`)
- [ ] T011 [P] [US3] Add `{ label: "CV", href: "#cv" }` to `pageLinks` in `src/components/ui/footer.tsx` (`FR-007`)

**Checkpoint**: Visitors can reach `#cv` from the navbar, footer, or direct `/#cv` URL.

---

## Phase 5: Automated Testing & Full Verification Gate

**Purpose**: Add comprehensive automated tests covering data integrity, UI/accessibility/navigation invariants, and PDF binary/text integrity, then verify lint, tests, and production build.

- [ ] T012 Create `tests/cv.test.ts` testing `src/data/cv.ts` completeness and safe URL schemes, `CvSection.tsx` / `Index.tsx` / `Navbar.tsx` / `footer.tsx` integration & accessibility invariants, and `public/Mohamed-Reda-Ali-CV.pdf` PDF 1.4 structure + ATS text presence (`FR-010`)
- [ ] T013 Run `npm test`, `npm run lint`, and `npm run build` to verify zero test failures, zero ESLint errors/warnings, and a clean TypeScript + Vite production build (`FR-011`, `FR-012`)

---

## Dependencies & Execution Order

- **Phase 1 (T001–T005)**: Start immediately; T002–T005 can run in parallel with T001.
- **Phase 2 (T006–T007)**: T006 can run in parallel with Phase 1; T007 depends on T006.
- **Phase 3 (T008)**: Depends on T001–T005 and T007.
- **Phase 4 (T009–T011)**: Depends on T008; T010 and T011 can run in parallel with T009.
- **Phase 5 (T012–T013)**: T012 depends on T001–T011; T013 depends on T012.

## Total Tasks

- **13 tasks** (`T001`–`T013`) across 5 phases, covering all 4 User Stories and all 12 Functional Requirements (`FR-001`–`FR-012`).
