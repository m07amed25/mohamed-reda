---

description: "Actionable, dependency-ordered implementation tasks for Tech Skills Showcase Section"
---

# Tasks: Tech Skills Showcase Section

**Input**: Design documents from `/specs/003-tech-skills-showcase-section/`  
**Prerequisites**: `plan.md` (required), `spec.md` (required), `research.md`, `data-model.md`, `quickstart.md`

**Tests**: Automated verification tests are explicitly required by `FR-010` and `FR-011` (`tests/skills.test.ts` and updated navbar assertions in `tests/cv.test.ts`).

**Organization**: Tasks are grouped by foundational infrastructure and user story priority so each increment is independently testable and directly traceable to `spec.md` (`FR-001`–`FR-011`) and `data-model.md`.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: User story label (`[US1]`, `[US2]`, `[US3]`, `[US4]`) — used strictly in User Story phases
- Every task specifies exact repository-relative file paths

---

## Phase 1: Foundational Data Model & Vector Logo Registry

**Purpose**: Establish the pure static TypeScript dataset, the 6 bespoke inline brand SVG marks, the exhaustive 71-icon registry, and the scoped monochrome-to-brand-color hover glow stylesheet. Zero new npm dependencies (`FR-009`).

**⚠️ CRITICAL**: Complete all foundational modules before implementing the section component or integration changes.

- [ ] T001 Create pure static TypeScript skills data module in `src/data/skills.ts` (zero JSX/React imports, zero `@/` path aliases, TypeScript 6 `erasableSyntaxOnly` compliant) defining `SkillCategoryId`, `SkillFilterId`, `SkillIconKey`, `SkillCategory`, `TechSkill`, `SkillFilterTab`, `skillCategories`, `techSkills` (all 71 technologies: 22 Frontend, 20 Backend, 14 CI/CD & DevOps, 15 AI & Agents), `getSkillsByCategory`, `getFeaturedSkills`, and `skillFilterTabs`, honoring canonical field constraints in `data-model.md` for `SkillCategory.id`, `SkillCategory.label`, `SkillCategory.shortLabel`, `SkillCategory.eyebrow`, `SkillCategory.summary`, `SkillCategory.accentColor`, `TechSkill.id`, `TechSkill.name`, `TechSkill.category`, `TechSkill.roleTag`, `TechSkill.iconKey`, `TechSkill.brandColor`, `TechSkill.featured`, `SkillFilterTab.id`, `SkillFilterTab.label`, and `SkillFilterTab.count` (`FR-002`, `FR-006`, `FR-009`)
- [ ] T002 [P] Create bespoke inline brand SVG components (`ZustandIcon`, `NuqsIcon`, `NextIntlIcon`, `AuthJsIcon`, `InngestIcon`, `GroqIcon`) in `src/components/skills/brand-icons.tsx` using crisp static JSX `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">` geometry with zero `dangerouslySetInnerHTML` and zero external URLs (`FR-005`, `FR-008`, `FR-009`)
- [ ] T003 [P] Create scoped monochrome-to-brand-color glow stylesheet in `src/components/skills/tech-skills.css` implementing `--skill-accent` resting-monochrome to hover/focus-within brand-color icon illumination, subtle `color-mix()` border and ambient radial glow, and `@media (prefers-reduced-motion: no-preference)` guards (`FR-006`, `FR-008`)
- [ ] T004 Create exhaustive vector icon registry in `src/components/skills/skill-icons.tsx` mapping every `SkillIconKey` (`Record<SkillIconKey, SkillIconComponent>`, per `data-model.md` `TechSkill.iconKey`) to its verified `react-icons/si` (63 icons), `react-icons/fa6` (`FaJava`), `react-icons/ri` (`RiOpenaiFill`), or `src/components/skills/brand-icons.tsx` (6 inline SVGs) export from `research.md`, plus a `<SkillIcon iconKey={...} className={...} />` renderer enforcing `aria-hidden="true"` (depends on T001, T002) (`FR-005`, `FR-008`, `FR-009`)

**Checkpoint**: `src/data/skills.ts`, `src/components/skills/brand-icons.tsx`, `src/components/skills/tech-skills.css`, and `src/components/skills/skill-icons.tsx` exist with compile-time 71/71 icon parity.

---

## Phase 2: User Story 1, User Story 2 & User Story 4 — Interactive Tech Skills Bento Showcase & Accessibility (Priority: P1/P2) 🎯 MVP

**Goal**: Deliver the complete `#skills` editorial dark bento section featuring all 71 technologies with authentic logos, flagship core-stack highlighting, monochrome-to-brand-color hover/focus glow, 5 interactive Radix UI category filter tabs with programmatically derived live counts (`71`, `22`, `20`, `14`, `15`), responsive `360px`–`1440px+` zero-overflow grid layout, and full keyboard/screen-reader/reduced-motion accessibility.

**Independent Test**: Render `TechSkills` on the homepage, inspect the default `All (71)` bento view and switch across `Frontend (22)`, `Backend (20)`, `CI/CD & DevOps (14)`, and `AI & Agents (15)` using both pointer clicks and keyboard Arrow/Home/End navigation; verify every logo renders cleanly, dark brands stay high-contrast on hover, and zero horizontal overflow occurs at `360px`–`1440px`.

- [ ] T005 [US1] [US2] [US4] Implement the Tech Skills Showcase Section in `src/components/skills/TechSkills.tsx` (depends on T001, T003, T004):
  - Root `<section ref={sectionRef} id="skills" aria-labelledby="skills-heading" tabIndex={-1}>` with `dark relative z-20 border-t border-white/15 bg-[#090e0c]` editorial dark palette (`stone-100`, `stone-300`, `green-200` accent) and `useLayoutEffect` direct `/#skills` hash-scroll support (`FR-001`, `FR-006`, `FR-007`)
  - Editorial header (`h2#skills-heading`, concise lead copy, summary metrics) and 5 interactive filter tabs using existing `@/components/ui/tabs` (`Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`) bound to `skillFilterTabs` (`data-model.md`: `SkillFilterTab.id`, `SkillFilterTab.label`, `SkillFilterTab.count`) with `min-h-11` targets, `tabular-nums` count badges, and WAI-ARIA keyboard support (`FR-003`, `FR-008`)
  - `All` bento overview combining 4-pillar domain overview cards (`data-model.md`: `SkillCategory.eyebrow`, `SkillCategory.label`, `SkillCategory.summary`, `SkillCategory.accentColor`) with flagship core logo previews + 4 grouped domain skill grids, plus focused domain hero banner and bento tile grid per single-category tab (`FR-004`)
  - Skill tile renderer binding `--skill-accent` to `TechSkill.brandColor`, displaying `<SkillIcon iconKey={skill.iconKey} />` (`aria-hidden="true"`), `TechSkill.name`, `TechSkill.roleTag`, and subtle `Core` accent emphasis when `TechSkill.featured` is `true` (`data-model.md`), inside `role="list"` containers with `min-w-0`, clean wrapping for `360px`–`1440px+`, `focus-visible` outlines, and `motion-safe:` transition guards (`FR-004`, `FR-005`, `FR-006`, `FR-008`)

**Checkpoint**: `TechSkills.tsx` delivers complete US1 (bento showcase + logos + hover glow), US2 (5 interactive filter tabs with live counts), and US4 (accessibility + reduced-motion safety).

---

## Phase 3: User Story 3 — Homepage Placement & Site-Wide Navigation Integration (Priority: P2)

**Goal**: Mount `<TechSkills />` cleanly between `<About />` and `<SelectedWork />` on the homepage and wire `#skills` into the kinetic navigation menu (`01`–`06`) and footer links.

**Independent Test**: Scroll from `<About />` into `#skills` and onward to `<SelectedWork />`; open Navbar to confirm `01 About`, `02 Skills`, `03 Work`, `04 Philosophy`, `05 CV`, `06 Contact`; click `Skills` in Navbar and Footer to verify smooth scroll to `#skills`; visit `/#skills` directly to verify mount scroll.

- [ ] T006 [US3] Mount `<TechSkills />` directly between `<About />` and `<div className="relative z-20"><SelectedWork /></div>` in `src/pages/Index.tsx` (depends on T005) (`FR-001`)
- [ ] T007 [P] [US3] Add `{ label: "Skills", href: "#skills", number: "02" }` and renumber Work (`"03"`), Philosophy (`"04"`), CV (`"05"`), and Contact (`"06"`) in `src/components/Navbar.tsx` (`FR-007`)
- [ ] T008 [P] [US3] Add `{ label: "Skills", href: "#skills" }` between About and Work in `pageLinks` in `src/components/ui/footer.tsx` (`FR-007`)

**Checkpoint**: `#skills` is mounted in the correct homepage position and reachable from Navbar, Footer, and direct `/#skills` URLs.

---

## Phase 4: Automated Testing, Regression Updates & Final Verification Gate

**Purpose**: Validate all data invariants, icon coverage, WCAG AA contrast, accessibility/security guarantees, and existing CV navigation test compatibility, then pass lint, tests, and production build cleanly.

- [ ] T009 [P] Update Navbar link number assertions for `CV` (`"05"`) and `Contact` (`"06"`) in `tests/cv.test.ts` so existing CV integration tests stay green with the 6-item navigation menu (depends on T007) (`FR-010`)
- [ ] T010 Create comprehensive automated test suite in `tests/skills.test.ts` (depends on T001–T008) verifying (`FR-010`, `SC-001`–`SC-005`):
  - Exact 71 unique technologies across all 4 categories (`frontend`: 22, `backend`: 20, `devops`: 14, `ai`: 15), exact `skillFilterTabs` counts (`71`, `22`, `20`, `14`, `15`), `getSkillsByCategory` and `getFeaturedSkills` behavior, zero duplicate IDs/names, and zero placeholder/lorem copy
  - Exhaustive icon registry coverage (every `TechSkill.iconKey` present in `src/components/skills/skill-icons.tsx`, every `react-icons` import verified to exist at runtime, and all 6 bespoke inline SVGs present in `src/components/skills/brand-icons.tsx` with `viewBox="0 0 24 24"`)
  - Programmatic WCAG AA contrast validation asserting every `TechSkill.brandColor` and `SkillCategory.accentColor` achieves `>= 4.5:1` contrast ratio against both `#090e0c` and `#151a18`
  - Accessibility, security, stacking, and integration invariants across `TechSkills.tsx`, `brand-icons.tsx`, `skill-icons.tsx`, `Index.tsx`, `Navbar.tsx`, and `footer.tsx` (`id="skills"`, `aria-labelledby="skills-heading"`, `tabIndex={-1}`, `relative z-20`, `role="list"`, `aria-hidden="true"`, `motion-safe:`, zero `dangerouslySetInnerHTML`, zero external `https://` image URLs, `<About />` < `<TechSkills />` < `<SelectedWork />`, Navbar `01`–`06`, Footer `#skills`)
- [ ] T011 Execute full verification suite (`npm test`, `npm run lint`, and `npm run build`) and confirm zero test failures, zero ESLint errors/warnings, and a clean TypeScript + Vite production build with zero added npm dependencies (depends on T009, T010) (`FR-009`, `FR-011`)

---

## Dependencies & Execution Order

### Phase Dependencies
- **Phase 1 (Foundational: T001–T004)**: Starts immediately; `T002` and `T003` can run in parallel with `T001`; `T004` depends on `T001` and `T002`.
- **Phase 2 (MVP Section: T005)**: Depends on Phase 1 (`T001`, `T003`, `T004`).
- **Phase 3 (Integration: T006–T008)**: `T006` depends on `T005`; `T007` and `T008` can run in parallel with `T006`.
- **Phase 4 (Verification: T009–T011)**: `T009` depends on `T007`; `T010` depends on `T001`–`T008`; `T011` depends on `T009` and `T010`.

### Parallel Opportunities
- `T001`, `T002`, and `T003` touch separate files (`src/data/skills.ts`, `src/components/skills/brand-icons.tsx`, `src/components/skills/tech-skills.css`) and can execute in parallel.
- `T006`, `T007`, and `T008` touch separate files (`src/pages/Index.tsx`, `src/components/Navbar.tsx`, `src/components/ui/footer.tsx`) and can execute in parallel after `T005`.
- `T009` and `T010` touch separate test files (`tests/cv.test.ts`, `tests/skills.test.ts`) and can execute in parallel after `T008`.

## Implementation Strategy

1. **Foundation First**: Build pure TS dataset (`T001`), bespoke brand SVGs (`T002`), hover-glow CSS (`T003`), and exhaustive icon registry (`T004`).
2. **Core MVP Showcase**: Implement `TechSkills.tsx` (`T005`) with 5 interactive Radix UI tabs, bento layout, and full a11y/reduced-motion compliance.
3. **Site Integration**: Wire into `Index.tsx` (`T006`), `Navbar.tsx` (`T007`), and `footer.tsx` (`T008`).
4. **Automated Gate**: Update `tests/cv.test.ts` (`T009`), create `tests/skills.test.ts` (`T010`), and run `npm test`, `npm run lint`, and `npm run build` (`T011`).

## Summary

- **Total Tasks**: 11 (`T001`–`T011`) across 4 phases
- **User Story Breakdown**: US1 (`T005`), US2 (`T005`), US3 (`T006`, `T007`, `T008`), US4 (`T005`) + Foundational (`T001`–`T004`) + Automated Verification (`T009`–`T011`)
- **Coverage**: 100% of Functional Requirements (`FR-001`–`FR-011`), 100% of Success Criteria (`SC-001`–`SC-005`), and 100% of constrained fields in `data-model.md`.
