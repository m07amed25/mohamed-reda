# Feature Specification: Downloadable CV Section

**Feature Branch**: `factory/002-downloadable-cv-section`

**Created**: 2026-12-05

**Status**: Approved

**Input**: User description: "I need to add a new section that contains My Cv which is downloadable. Use shadcn and bueatifual ready components. this is my cv attached" (with confirmed user clarification to generate a clean, print-ready ATS PDF file at `public/Mohamed-Reda-Ali-CV.pdf` from the attached CV content).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Download & Preview ATS-Ready CV PDF (Priority: P1)

As a recruiter or hiring manager visiting Mohamed Reda Ali's portfolio homepage, I want to immediately download his CV as a clean, ATS-friendly PDF file (or open it in a new browser tab to inspect/print) so I can share it with my hiring team or upload it to an applicant tracking system without formatting issues.

**Why this priority**: The downloadable CV PDF is the core deliverable requested by the user and the highest-value conversion action for recruiters.

**Independent Test**: Can be fully tested by navigating to `#cv` on the homepage, clicking the **Download CV** button to verify a direct download of `Mohamed-Reda-Ali-CV.pdf`, clicking **Open PDF** to verify it opens in a new tab with `rel="noopener noreferrer"`, and inspecting `public/Mohamed-Reda-Ali-CV.pdf` to verify it is a valid PDF 1.4 document with selectable ATS-parseable text covering all CV sections.

**Acceptance Scenarios**:

1. **Given** a visitor is viewing the `#cv` section on the homepage, **When** they click the primary "Download CV" action, **Then** the browser initiates a file download of `/Mohamed-Reda-Ali-CV.pdf` with the suggested filename `Mohamed-Reda-Ali-CV.pdf`.
2. **Given** a visitor wants to preview the PDF before downloading, **When** they click the secondary "Open PDF" action, **Then** `/Mohamed-Reda-Ali-CV.pdf` opens in a new browser tab (`target="_blank" rel="noopener noreferrer"`).
3. **Given** the static PDF file `public/Mohamed-Reda-Ali-CV.pdf` is inspected by an ATS parser or automated test, **When** its binary content is parsed, **Then** it starts with `%PDF-1.4`, ends with `%%EOF`, contains a valid `xref` table, and includes selectable text for Mohamed Reda Ali's contact details, summary, Mansoura University education, Omnexa experience, technical skills, extracurricular activities, projects (`DevReview-AI` and `Rawad`), and personal skills.

---

### User Story 2 - Browse Complete Structured CV On-Page with shadcn/ui Components (Priority: P1)

As a visitor browsing the portfolio, I want to read Mohamed Reda Ali's full CV directly on the page in a well-organized, visually polished editorial layout built with shadcn/ui components (`Card`, `Tabs`, `Badge`, `Separator`, `Button`), so I can quickly scan his experience, education, skills, projects, and activities without having to leave the site.

**Why this priority**: Presenting the complete, accurate CV content inline using shadcn/ui components fulfills the user's explicit request for a beautiful CV section while maintaining visual cohesion with the portfolio.

**Independent Test**: Can be fully tested by rendering the homepage, scrolling to `#cv`, switching through the CV tabs/views (Overview / Experience & Education, Technical Skills, Projects & Activities), and verifying every piece of CV information from `request.md` is accurately displayed with proper contrast, responsive layout, and shadcn/ui component primitives.

**Acceptance Scenarios**:

1. **Given** a visitor scrolls to the `#cv` section, **When** the section renders, **Then** they see a sticky/structured header card with Mohamed Reda Ali's full name, location (`Dakhlyia – Mansoura`), clickable email (`mailto:m07hamedreda25@gmail.com`), phone (`tel:+201068145227`), LinkedIn, GitHub, professional summary, and Download/Open PDF action buttons.
2. **Given** a visitor interacts with the shadcn/ui `Tabs` navigation inside the CV section, **When** they switch between **Experience & Education**, **Skills**, and **Projects & Activities** (or view all structured panels), **Then** the corresponding shadcn/ui `Card`s, `Badge`s, and `Separator`s display the exact CV details for:
   - **Experience**: Omnexa (`Jul 2026 – Oct 2026`), all 9 listed skills, and all 5 "What I Learnt" engineering accomplishments.
   - **Education**: Computer Science, Mansoura University (`Oct 2022 – Jul 2026`, Grade: `Good`), and all 4 coursework/learning highlights.
   - **Technical Skills**: Front-End (Programming, Frameworks & Libraries, Database, UI/UX & Tools, Testing & DevTools), Back-End (Programming, Frameworks, Database), Version Control, and Communication.
   - **Projects**: `DevReview-AI (AI Code Review System from GitHub)` with live (`https://codecatch.dev`) and GitHub (`https://github.com/m07amed25/DevReview-AI`) links and all 3 features; `Rawad - رواد` with live (`https://rawad-mu.vercel.app`) and GitHub (`https://github.com/m07amed25/rawad`) links and all 5 features.
   - **Extracurricular Activities**: Mega Team MU (`2022 – March, 2025`, Member) and CAT Reloaded MU (`2025 – Feb, Present`, Member).
   - **Personal Skills**: Communication Skills (Mega Team MU), Teamwork (Mega Team MU), Leadership (Mega Team MU), Video Editing (Mega Team MU – CAT Reloaded MU).
3. **Given** a visitor views the CV section on mobile (`375px`), tablet (`768px`), or desktop (`1280px+`), **When** the layout adapts, **Then** there is zero horizontal overflow, touch targets meet minimum `44px` height, and tab triggers wrap or scroll cleanly without clipping.

---

### User Story 3 - Navigate Directly to the CV Section via Site Navigation & Hash Anchor (Priority: P2)

As a visitor using the kinetic navigation menu or footer links (or arriving via a direct `/#cv` URL), I want a dedicated **CV** navigation item that smoothly scrolls to and focuses the `#cv` section so I can jump straight to the resume from anywhere on the portfolio.

**Why this priority**: Discoverability ensures recruiters can locate the CV in one click from the main menu or footer, matching the portfolio's existing Lenis smooth-scroll and hash-anchor behavior.

**Independent Test**: Can be fully tested by opening the site navigation menu (`Navbar.tsx`), clicking the `CV` (`#cv`) link, verifying smooth scrolling to `#cv` and URL hash update, and verifying the Footer navigation includes a `#cv` link.

**Acceptance Scenarios**:

1. **Given** a visitor opens the kinetic navigation menu, **When** they view the primary links, **Then** a `CV` link pointing to `#cv` appears in sequential order (`01` About, `02` Work, `03` Philosophy, `04` CV, `05` Contact).
2. **Given** a visitor clicks the `CV` link in the navigation menu or footer, **When** the navigation closes or link activates, **Then** the viewport smoothly scrolls to `#cv` via Lenis (or native instant scroll when `prefers-reduced-motion: reduce` is enabled).
3. **Given** a visitor loads the page directly with `/#cv` in the URL, **When** the page mounts, **Then** the CV section scrolls into view cleanly without breaking layout or focus management.

---

### User Story 4 - Keyboard, Screen-Reader & Reduced-Motion Accessibility (Priority: P2)

As a keyboard-only or screen-reader user, I want full keyboard navigation across the CV tabs, download buttons, and external project/contact links, with visible focus rings, semantic headings, and respect for `prefers-reduced-motion`.

**Why this priority**: Accessibility is a first-class quality standard across the existing portfolio (`About`, `Philosophy`, `Footer`, `Navbar`) and ensures inclusive recruiter access.

**Independent Test**: Can be fully tested by tabbing through the CV section with a keyboard (Tab, Shift+Tab, ArrowLeft/ArrowRight on Radix Tabs), verifying visible `focus-visible` outlines, verifying `aria-labelledby="cv-heading"` and semantic list markup, and verifying no motion runs when `prefers-reduced-motion: reduce` is active.

**Acceptance Scenarios**:

1. **Given** a keyboard user focuses a tab trigger in the CV `TabsList`, **When** they press ArrowRight / ArrowLeft or Enter / Space, **Then** Radix UI Tabs switches panels and updates `aria-selected` and `aria-controls` properly.
2. **Given** a user has `prefers-reduced-motion: reduce` enabled, **When** they scroll into `#cv` or hover interactive elements, **Then** decorative transitions/transforms are suppressed via `motion-safe:` utilities.
3. **Given** any external link (LinkedIn, GitHub, Live Preview, Open PDF), **When** rendered in the DOM, **Then** it uses `target="_blank"` paired with `rel="noopener noreferrer"` and clear accessible labels (no ambiguous "Click here" links).

---

### Edge Cases

- **Typo normalization in source CV**: The source PDF printed `Dakhlyia – Masnoura`; both the web UI and generated PDF MUST render the corrected spelling `Dakhlyia – Mansoura`.
- **Arabic text in ATS PDF**: The project title `Rawad - رواد` includes Arabic script. The web UI (UTF-8 HTML) MUST display `Rawad - رواد` faithfully, while the generated PDF (using built-in Type 1 `Helvetica` Latin-1 fonts for maximum ATS compatibility and zero font-embedding bloat) MUST render clean ASCII `Rawad` so no garbled or missing glyphs appear in any PDF viewer.
- **External URL safety**: Every `href` in `src/data/cv.ts` MUST be validated in unit tests to use only `https:`, `mailto:`, `tel:`, or root-relative `/Mohamed-Reda-Ali-CV.pdf` schemes (never `javascript:` or `data:`).
- **Missing or corrupted PDF asset**: Automated tests (`tests/cv.test.ts`) MUST verify `public/Mohamed-Reda-Ali-CV.pdf` exists on disk, is non-empty (> 1 KB), begins with `%PDF-1.4`, ends with `%%EOF`, and contains all required CV sections as readable text.
- **Small viewports & long skill badges**: On 375px screens, multi-word skill badges (e.g., `Component-Based Architecture`, `React Testing Library`) and tab triggers MUST wrap cleanly without causing horizontal page overflow (`overflow-x`).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST add a dedicated `<section id="cv" aria-labelledby="cv-heading" tabIndex={-1}>` on the portfolio homepage (`src/pages/Index.tsx`), positioned between `Philosophy` and the Contact (`Bookademo3`) section.
- **FR-002**: System MUST store all CV content in a strongly typed, single-source-of-truth TypeScript data module (`src/data/cv.ts`) containing verbatim accurate details from `request.md`: Header & Contact (`Mohamed Reda Ali`, `Dakhlyia – Mansoura`, `+201068145227`, `m07hamedreda25@gmail.com`, LinkedIn, GitHub), Professional Summary, Education (Mansoura University, `Oct 2022 – Jul 2026`, Grade: `Good`, 4 highlights), Experience (Omnexa, `Jul 2026 – Oct 2026`, 9 skills, 5 accomplishments), Technical Skills (Front-End 5 sub-groups, Back-End 3 sub-groups, Version Control, Communication), Extracurricular Activities (Mega Team MU, CAT Reloaded MU), Projects (`DevReview-AI` and `Rawad - رواد` with live & GitHub URLs and all features), and Personal Skills (4 items with organization context).
- **FR-003**: System MUST provide a static, ATS-friendly, print-ready PDF file at `public/Mohamed-Reda-Ali-CV.pdf` generated reproducibly via a zero-dependency Python script (`scripts/generate-cv-pdf.py`) containing all CV sections with selectable text and clickable URI links.
- **FR-004**: System MUST provide a primary **Download CV** button rendered via shadcn/ui `<Button asChild>` wrapping `<a href="/Mohamed-Reda-Ali-CV.pdf" download="Mohamed-Reda-Ali-CV.pdf">` and a secondary **Open PDF** button wrapping `<a href="/Mohamed-Reda-Ali-CV.pdf" target="_blank" rel="noopener noreferrer">`.
- **FR-005**: System MUST build the CV section UI using shadcn/ui components aligned with the repository's `radix-vega` configuration (`components.json`), reusing existing `Button` (`src/components/ui/button.tsx`) and adding standard shadcn/ui primitives `Card` (`src/components/ui/card.tsx`), `Badge` (`src/components/ui/badge.tsx`), `Separator` (`src/components/ui/separator.tsx`), and `Tabs` (`src/components/ui/tabs.tsx` powered by the already-installed `radix-ui` package).
- **FR-006**: System MUST organize the CV content using shadcn/ui `Tabs` (with tabs for **Experience & Education**, **Technical Skills**, and **Projects & Activities**) paired with a persistent profile/summary + download header card so visitors can scan the entire CV without overwhelming vertical scroll.
- **FR-007**: System MUST integrate the CV section into the site navigation:
  - Add `{ label: "CV", href: "#cv", number: "04" }` to `src/components/Navbar.tsx` (updating Contact to `"05"`).
  - Add `{ label: "CV", href: "#cv" }` to `pageLinks` in `src/components/ui/footer.tsx`.
  - Handle direct `#cv` hash fragment scrolling on mount in `CvSection` via `useLayoutEffect` (matching `Philosophy.tsx`).
- **FR-008**: System MUST match the portfolio's editorial visual system: dark surface (`bg-[#090e0c]` with `.dark` CSS variable scope for shadcn tokens, `border-t border-white/15`, `text-stone-100` / `text-stone-300`, `green-200` editorial accents, `font-sans` bold tight-tracked heading with `green-200` accent word) and WCAG AA contrast ratios.
- **FR-009**: System MUST enforce accessibility and motion safety: semantic heading hierarchy (`h2` → `h3` → `h4`), `role="list"` on styled lists for VoiceOver compatibility, minimum `44px` interactive targets on mobile, visible `focus-visible` outlines, `rel="noopener noreferrer"` on all external `_blank` links, and `motion-safe:` guards on all hover/transform animations.
- **FR-010**: System MUST include automated tests in `tests/cv.test.ts` executed by `npm test` (`node --test tests/*.test.ts`) verifying:
  - Completeness and accuracy of `src/data/cv.ts` (all sections, counts, contact links, safe URL schemes, zero placeholder/lorem text).
  - Structural and accessibility checks on `src/components/cv/CvSection.tsx`, `src/components/Navbar.tsx`, `src/components/ui/footer.tsx`, and `src/pages/Index.tsx` (presence of `id="cv"`, `download="Mohamed-Reda-Ali-CV.pdf"`, `rel="noopener noreferrer"`, `#cv` nav link).
  - Integrity and ATS text extractability of `public/Mohamed-Reda-Ali-CV.pdf` (valid `%PDF-1.4` header, `%%EOF` footer, `xref` table, non-empty size, presence of all key CV text strings).
- **FR-011**: System MUST pass `npm run lint`, `npm test`, and `npm run build` (`tsc -b && vite build`) with zero errors and zero warnings introduced.
- **FR-012**: System MUST NOT introduce any new runtime npm dependencies (all required packages — `radix-ui`, `lucide-react`, `class-variance-authority`, `clsx`, `tailwind-merge` — are already installed in `package.json`).

### Key Entities

- **CvProfile**: Represents personal identity and contact details (`fullName`, `role`, `location`, `phone`, `email`, `linkedin`, `github`, `summary`, `pdfPath`, `pdfDownloadName`).
- **CvExperienceItem**: Represents a work/internship role (`company`, `role`, `period`, `skills: string[]`, `highlights: string[]`).
- **CvEducationItem**: Represents academic background (`degree`, `institution`, `period`, `grade`, `highlights: string[]`).
- **CvSkillGroup**: Represents a technical skill domain (`category`: Front-End | Back-End | Version Control | Communication, `subgroups`: `{ label: string; items: string[] }[]` or flat `items`).
- **CvProjectItem**: Represents a featured CV project (`name`, `subtitle`, `pdfName`, `liveUrl`, `githubUrl`, `features: string[]`).
- **CvActivityItem**: Represents an extracurricular membership (`organization`, `role`, `period`).
- **CvPersonalSkillItem**: Represents a soft/personal skill with context (`skill`, `context`).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Visitors can initiate a download of `Mohamed-Reda-Ali-CV.pdf` in 1 click from the `#cv` section and within 2 clicks from anywhere on the page (Menu → CV → Download CV).
- **SC-002**: `public/Mohamed-Reda-Ali-CV.pdf` is a valid, self-contained PDF 1.4 file (< 100 KB) containing 100% of the CV sections from `request.md` as selectable, ATS-parseable text.
- **SC-003**: 100% of CV data fields from `request.md` (contact info, summary, education, Omnexa experience + 9 skills + 5 highlights, all technical skill categories, 2 extracurriculars, 2 projects + live/GitHub links + 8 total features, 4 personal skills) are rendered on-page using shadcn/ui components (`Card`, `Tabs`, `Badge`, `Separator`, `Button`).
- **SC-004**: Zero new npm dependencies are added to `package.json`.
- **SC-005**: All automated checks pass cleanly: `npm test` (including new `tests/cv.test.ts` suite), `npm run lint`, and `npm run build` (`tsc -b && vite build`) exit with status 0.
- **SC-006**: Zero horizontal overflow across `375px`, `768px`, and `1440px` viewports, and full keyboard navigation works across all tabs, links, and download controls.

## Assumptions

- The portfolio is a client-side React 19 + Vite 8 + Tailwind CSS 4 single-page application served statically; placing `Mohamed-Reda-Ali-CV.pdf` in `public/` makes it available at `/Mohamed-Reda-Ali-CV.pdf` in both `vite dev` and production builds (`dist/Mohamed-Reda-Ali-CV.pdf`).
- The existing `radix-ui` (`^1.8.1`) package already provides `Tabs` and `Separator` primitives, so no external package installation is required.
- Python 3 (already present in the environment) will be used at build/authoring time to run `scripts/generate-cv-pdf.py` and emit the committed `public/Mohamed-Reda-Ali-CV.pdf` artifact; runtime visitors download the static PDF directly with zero server-side processing.
- Existing `About`, `SelectedWork`, `Philosophy`, `Bookademo3`, and `Footer` sections remain intact; only minimal navigation additions (`Navbar.tsx`, `Footer.tsx`) and section mounting (`Index.tsx`) are needed outside the new CV module and UI primitives.
