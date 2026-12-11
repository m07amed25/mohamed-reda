VERDICT: CHANGES

## Summary

The Tech Skills Showcase Section (`#skills`) delivers a strong visual and functional foundation across all four user stories: all 71 technologies across 4 domains render crisp bundled vector brand logos with zero external requests, dark-surface-safe brand colors pass WCAG AA (`>= 4.5:1`), the 5 Radix UI filter tabs expose accurate programmatically derived counts (`71`, `22`, `20`, `14`, `15`) with `44px` (`min-h-11`) targets, reduced-motion transitions are properly guarded, and site-wide navigation (`Navbar` `01`–`06`, `Footer`, and `/#skills` mount scrolling + `relative z-20` stacking over sticky `<About />`) works cleanly.

However, two **HIGH** keyboard/focus-management defects and one **MEDIUM** screen-reader usability defect block approval:
1. Activating any of the 4 domain pillar overview buttons inside the `All` tab unmounts the focused `<button>` without transferring focus, dropping keyboard and screen-reader focus back to `document.body`.
2. Placing `tabIndex={0}` on all 71 non-interactive `<li>` skill tiles creates 77 sequential Tab stops inside `#skills` in the default `All` view (with no skip bypass) and misleads assistive-technology users with dead focus stops.
3. Applying `aria-label` on the pillar overview `<button>` cards hides their domain `summary` copy from screen-reader users in the `All` view.

## Findings

### UX-001 — Focus Loss to `document.body` When Activating Pillar Overview Cards
- **Severity**: `HIGH`
- **Evidence & File Reference**: `src/components/skills/TechSkills.tsx:235-252`, `src/components/ui/tabs.tsx:50-64`
- **User Impact**: Inside `<TabsContent value="all">`, each of the 4 domain pillar cards is a `<button type="button">` that calls `setActiveFilter(category.id)` on click/activation. Because Radix `TabsPrimitive.Content` unmounts inactive panels (no `forceMount`), activating a pillar card via keyboard (`Enter`/`Space`) or screen reader removes the currently focused `<button>` from the DOM with no programmatic focus handoff. Focus drops to `document.body`, so pressing `Tab` next sends the user back to the top of the page (Navbar/Hero) and screen readers receive no focus confirmation of the filtered domain view. This violates WCAG 2.1 SC 2.4.3 (Focus Order) and degrades `US2` / `US4` domain-filtering ergonomics.

### UX-002 — Severe Keyboard Tab-Stop Fatigue & Semantic Misuse of `tabIndex={0}` on 71 Non-Interactive Skill Tiles
- **Severity**: `HIGH`
- **Evidence & File Reference**: `src/components/skills/TechSkills.tsx:45-50`, `src/components/skills/TechSkills.tsx:320-327`, `src/components/skills/tech-skills.css:31-57`
- **User Impact**: Every `SkillTile` renders `<li tabIndex={0}>` even though tiles have no interactive ARIA role, no click handler, and no keyboard action on `Enter`/`Space`. In the default `All` view, keyboard-only visitors must press `Tab` **77 times** (active tab trigger, tabpanel, 4 pillar buttons, and 71 static `<li>` tiles) with no skip link to travel from `<About />` past `#skills` to `<SelectedWork />`. Assistive-technology users encounter 71 non-actionable focus stops presented as interactive stops without any behavior, violating WCAG 2.1 SC 2.4.3 (Focus Order) and WAI-ARIA authoring guidance (`US4`).

### UX-003 — Pillar Card `aria-label` Masks Domain Summary Descriptions for Screen-Reader Users in `All` View
- **Severity**: `MEDIUM`
- **Evidence & File Reference**: `src/components/skills/TechSkills.tsx:245-268`, `src/components/skills/TechSkills.tsx:299-318`
- **User Impact**: Each pillar overview `<button>` sets `aria-label={`Filter skills to ${category.label} (${domainSkills.length} technologies)`}`, which overrides Name From Content on a `<button>` (presentational children). Because `category.summary` is only rendered inside these pillar buttons in the `All` tab (and not repeated in the 4 grouped domain headings below), screen-reader users browsing the default `All` overview cannot access the editorial domain descriptions available to sighted visitors (`US1` / `US4`).

## Severity

HIGH

## Evidence & File References

### Files Inspected (Read-Only)
- Spec & planning artifacts: `.specify/memory/constitution.md`, `factory/lessons.md`, `specs/003-tech-skills-showcase-section/spec.md`, `specs/003-tech-skills-showcase-section/plan.md`, `specs/003-tech-skills-showcase-section/data-model.md`, `specs/003-tech-skills-showcase-section/tasks.md`, `specs/003-tech-skills-showcase-section/research.md`, `specs/003-tech-skills-showcase-section/quickstart.md`, `factory/jobs/003-tech-skills-showcase-section/request.md`, `factory/jobs/003-tech-skills-showcase-section/build.md`, `factory/jobs/003-tech-skills-showcase-section/checks.md`
- Implementation & tests: `src/data/skills.ts`, `src/components/skills/TechSkills.tsx`, `src/components/skills/tech-skills.css`, `src/components/skills/skill-icons.tsx`, `src/components/skills/brand-icons.tsx`, `src/pages/Index.tsx`, `src/components/Navbar.tsx`, `src/components/ui/footer.tsx`, `src/components/ui/tabs.tsx`, `src/components/ui/badge.tsx`, `src/components/ui/sterling-gate-kinetic-navigation.tsx`, `src/components/about/About.tsx`, `src/components/cv/CvSection.tsx`, `src/components/philosophy/Philosophy.tsx`, `src/lib/scroll.ts`, `src/App.tsx`, `src/index.css`, `tests/skills.test.ts`
- Diff verified via read-only `git diff main...HEAD`

### User Flows & Acceptance Scenarios Verified
- **US1 (Bento Showcase, 71 Logos, Dark-Safe Hover Glow, Responsive `360px`–`1440px+`)**: Verified 71 unique technologies (`22` Frontend, `20` Backend, `14` CI/CD & DevOps, `15` AI & Agents), 100% local vector brand logos (`63` `react-icons/si`, `1` `fa6`, `1` `ri`, `6` bespoke inline SVGs), `>= 4.5:1` WCAG AA contrast on dark surfaces, `relative z-20` opaque `bg-[#090e0c]` stacking over sticky `<About />` (`z-10`), `min-w-0`/`break-words`/`truncate` overflow guards, and non-color-only `Core` badges (`dot` + `"Core"` label).
- **US2 (5 Interactive Filter Tabs with Live Counts)**: Verified programmatic counts (`71`, `22`, `20`, `14`, `15`), `min-h-11` (`44px`) Radix `TabsTrigger` targets, `tabular-nums` badges, and clean single-domain filtering — **blocked by UX-001** when filtering via the 4 pillar overview cards inside the `All` tab.
- **US3 (Navbar `01`–`06`, Footer `Skills`, Direct `/#skills` Deep-Link)**: Verified `Navbar.tsx` (`01` About through `06` Contact with `02` Skills `#skills`), `footer.tsx` (`Skills` between `About` and `Work` using `scrollToHashTarget`), `sterling-gate-kinetic-navigation.tsx` focus/scroll handoff to `tabIndex={-1}` on `<section id="skills">`, and `useLayoutEffect` direct `/#skills` instant scroll matching `Philosophy.tsx` and `CvSection.tsx`.
- **US4 (Keyboard, Screen-Reader & Reduced-Motion Accessibility)**: Verified `aria-labelledby="skills-heading"`, `h2` → `h3` heading hierarchy, `role="list"`, `aria-hidden="true"` + `focusable="false"` on all decorative SVGs, and full `prefers-reduced-motion` compliance (`@media (prefers-reduced-motion: no-preference)` in `tech-skills.css` and `motion-safe:` utilities in `TechSkills.tsx` / `tabs.tsx`) — **blocked by UX-001, UX-002, and UX-003**.

## Required Corrections

1. **Preserve focus when filtering via Pillar Overview Cards (`UX-001`)**: In `src/components/skills/TechSkills.tsx`, store refs to each `TabsTrigger` (e.g., `useRef<Partial<Record<SkillFilterId, HTMLButtonElement | null>>>({})`) or active `TabsContent`. When a pillar card button (`TechSkills.tsx:249`) activates a category filter, transfer focus cleanly (e.g., via `requestAnimationFrame` or an effect scoped to pillar-card transitions) to the newly activated `TabsTrigger` (or newly mounted `TabsContent`) with `{ preventScroll: true }` so keyboard and screen-reader users remain anchored inside `#skills` rather than falling back to `document.body`.
2. **Eliminate 71 dead Tab stops on static skill tiles (`UX-002`)**: In `src/components/skills/TechSkills.tsx:46-50`, remove `tabIndex={0}` from static non-interactive `<li>` skill tiles (keeping `.skill-tile:hover`, `:focus-visible`, and `:focus-within` styles in `tech-skills.css` while interactive tabs and pillar cards carry keyboard focus), **or**, if individual tile keyboard inspection is intentionally kept for `US1` Scenario 3 / `FR-006`, implement roving `tabIndex` (only one `tabIndex={0}` per skill list, `tabIndex={-1}` on remaining tiles, with Arrow-key navigation inside the list) so each skill list adds at most one Tab stop instead of 71.
3. **Expose pillar card summaries to screen readers (`UX-003`)**: In `src/components/skills/TechSkills.tsx:245-268`, add a stable ID (e.g., `id={`skills-pillar-summary-${category.id}`}`) to the `category.summary` `<span>` and set `aria-describedby={`skills-pillar-summary-${category.id}`}` on the pillar `<button>` so screen-reader users receive both the concise button action name and the domain summary description in the `All` tab.

## Final Verdict

VERDICT: CHANGES — Fix focus loss when activating pillar overview cards (`UX-001`), remove the 71 non-interactive `tabIndex={0}` Tab stops on skill tiles or switch to roving tabindex (`UX-002`), and expose pillar domain summaries via `aria-describedby` (`UX-003`) before approval.
