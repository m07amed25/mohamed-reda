# Philosophy Editorial Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the Philosophy section into a minimal, dark architectural editorial section (`#090e0c`) with refined engineering copy, Tailwind v4 utilities, accessible motion, and contract tests.

**Architecture:** Extract the Philosophy section's structured copy and project links into a pure TypeScript module (`src/components/philosophy/principles.ts`) so it can be verified directly by `node --test`, rewrite `src/components/philosophy/Philosophy.tsx` to match the `max-w-7xl` `2fr / 3fr` editorial grid of `About` and `Contact` on `SelectedWork`'s `#090e0c` surface using Tailwind v4 + `motion/react`, and delete the 320-line bespoke `philosophy.css`.

**Tech Stack:** React 19, TypeScript, Tailwind CSS v4, `motion/react`, `lucide-react`, Node native test runner (`node --test`).

**Spec:** [docs/superpowers/specs/2026-12-03-philosophy-editorial-redesign-design.md](../specs/2026-12-03-philosophy-editorial-redesign-design.md)

## Global Constraints

- Surface `#090e0c`, primary text `text-stone-100`, secondary text `text-stone-300`, accent `text-green-200`, hairlines `border-white/15`, selection `selection:bg-green-200 selection:text-stone-950`.
- Preserve `id="philosophy"`, `tabIndex={-1}`, `aria-labelledby="philosophy-heading"`, and `useLayoutEffect` hash scroll sync (`window.location.hash === "#philosophy"`).
- Wrap Motion elements in `<MotionConfig reducedMotion="user">` with `viewport={{ once: true, amount: 0.2 }}` and hoist static arrays/configs to module scope.
- No new npm dependencies; delete `src/components/philosophy/philosophy.css`; no duplicate project URLs across principles.
- Interactive external links must have `min-h-11` tap targets, `target="_blank" rel="noopener noreferrer"`, and `focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-200`.

## Review Focus

1. **Duplicate or invalid project links:** Two principles must not link to the same project URL, and every external link must be a valid `https://` destination from `projectLinks` (pinned in Task 1 unit tests).
2. **Reduced-motion safety:** With `prefers-reduced-motion: reduce`, `MotionConfig reducedMotion="user"` must prevent transform animations and never trap content invisible (verified in Task 2 code + Task 3 browser check).
3. **Screen-reader index duplication:** Visual `"01" / "02" / "03"` spans inside `<ol>` must carry `aria-hidden="true"` so assistive tech does not announce `"1. 01"` (verified in Task 2).
4. **Hash deep-linking & focus:** Navigating via `#philosophy` (both from `Navbar` and initial page load) must land cleanly with zero overlap behind the fixed menu toggle (verified in Task 2 + Task 3).
5. **Responsive reflow & zero orphan CSS:** Mobile (`390px`) and desktop (`1440px`) viewports must have zero horizontal overflow, clean spacing, and zero leftover references to `philosophy.css` (verified in Task 2 + Task 3).

---

### Task 1: Principles Data Module & Contract Tests

**Files:**
- Create: `src/components/philosophy/principles.ts`
- Create: `tests/philosophy.test.ts`

**Interfaces:**
- Consumes: `projectLinks` from `../../lib/project-links.ts`
- Produces:
  - `export interface PrincipleLink { readonly label: string; readonly href: string }`
  - `export interface Principle { readonly number: string; readonly title: string; readonly description: string; readonly link?: PrincipleLink }`
  - `export const philosophyIntro: { readonly eyebrow: string; readonly headingPrimary: string; readonly headingAccent: string; readonly lead: string }`
  - `export const principles: readonly Principle[]`

- [ ] **Step 1: Write the failing contract tests in `tests/philosophy.test.ts`**

```ts
import assert from "node:assert/strict";
import test from "node:test";
import { philosophyIntro, principles } from "../src/components/philosophy/principles.ts";
import { projectLinks } from "../src/lib/project-links.ts";

test("philosophyIntro exposes the approved minimal heading and thesis", () => {
  assert.equal(philosophyIntro.eyebrow, "03 / Philosophy");
  assert.equal(philosophyIntro.headingPrimary, "Built around");
  assert.equal(philosophyIntro.headingAccent, "the work.");
  assert.ok(philosophyIntro.lead.length > 40);
});

test("principles have sequential 01–03 indices and non-empty copy", () => {
  assert.equal(principles.length, 3);
  assert.deepEqual(
    principles.map((item) => item.number),
    ["01", "02", "03"],
  );
  for (const item of principles) {
    assert.ok(item.title.trim().length > 0);
    assert.ok(item.description.trim().length > 20);
  }
});

test("principle project links are valid HTTPS URLs with no duplicate destinations", () => {
  const linked = principles.flatMap((item) => (item.link ? [item.link] : []));
  assert.deepEqual(
    linked.map((link) => link.href),
    [projectLinks.codeCatch.live, projectLinks.rawad.live],
  );
  assert.equal(new Set(linked.map((link) => link.href)).size, linked.length);
  for (const link of linked) {
    assert.match(link.href, /^https:\/\//);
    assert.ok(link.label.trim().length > 0);
  }
  assert.equal(principles[2].link, undefined);
});
```

- [ ] **Step 2: Run the test to confirm it fails before implementation**

Run: `node --test tests/philosophy.test.ts`  
Expected: FAIL (`ERR_MODULE_NOT_FOUND` for `principles.ts`).

- [ ] **Step 3: Create `src/components/philosophy/principles.ts` with exact approved copy**

Export `PrincipleLink`, `Principle`, `philosophyIntro`, and `principles` importing `projectLinks` from `../../lib/project-links.ts`:
- `philosophyIntro`:
  - `eyebrow`: `"03 / Philosophy"`
  - `headingPrimary`: `"Built around"`
  - `headingAccent`: `"the work."`
  - `lead`: `"Good software starts with how people actually work—and where friction slows them down. I focus on clear interfaces, durable architecture, and automation that keeps people in control."`
- `principles`:
  1. `number: "01"`, `title: "Meet users inside their workflow"`, `description: "Tools earn adoption when they remove context switching. In Code Catch, AI review findings and suggested fixes live directly inside the GitHub pull request—right where teams already discuss and merge code."`, `link: { label: "Code Catch", href: projectLinks.codeCatch.live }`
  2. `number: "02"`, `title: "Make accessibility structural"`, `description: "Inclusive design belongs in the data model, not an afterthought. Rawad lets teachers attach sign-language videos to individual exam questions so students can follow along seamlessly during timed assessments."`, `link: { label: "Rawad", href: projectLinks.rawad.live }`
  3. `number: "03"`, `title: "Automate repetition, preserve judgment"`, `description: "Software should absorb predictable overhead and hand nuanced decisions back to people—from automated background checks and objective grading to clean boundaries that keep systems easy to test and extend."` (no `link`)

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test`  
Expected: All tests in `tests/philosophy.test.ts` and existing contact tests PASS.

- [ ] **Step 5: Commit Task 1**

```bash
git add src/components/philosophy/principles.ts tests/philosophy.test.ts
git commit -m "feat(philosophy): add structured principles data and contract tests"
```

---

### Task 2: Redesign `Philosophy.tsx` & Remove `philosophy.css`

**Files:**
- Modify: `src/components/philosophy/Philosophy.tsx`
- Delete: `src/components/philosophy/philosophy.css`

**Interfaces:**
- Consumes: `philosophyIntro`, `principles` from `./principles`
- Produces: `export default function Philosophy(): JSX.Element` (default export consumed by `src/pages/Index.tsx`)

- [ ] **Step 1: Rewrite `src/components/philosophy/Philosophy.tsx` using Tailwind v4 + `motion/react`**

Implement `Philosophy`:
- Hoist module-level constants:
  - `VIEWPORT = { once: true, amount: 0.2 } as const`
  - `EASE = [0.22, 1, 0.36, 1] as const`
  - `INTRO_INITIAL = { opacity: 0, y: 12 } as const`
  - `ITEM_INITIAL = { opacity: 0, y: 16 } as const`
  - `VISIBLE = { opacity: 1, y: 0 } as const`
- Keep `useLayoutEffect` scrolling `sectionRef.current?.scrollIntoView({ behavior: "instant" })` when `window.location.hash === "#philosophy"`.
- Render `<MotionConfig reducedMotion="user">` around `<section ref={sectionRef} id="philosophy" aria-labelledby="philosophy-heading" tabIndex={-1}>` styled with:
  - `relative z-20 border-t border-white/15 bg-[#090e0c] px-6 py-24 font-sans text-stone-100 selection:bg-green-200 selection:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-green-200 md:px-10 md:py-32`
  - Container: `mx-auto grid w-full max-w-7xl gap-14 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20`
  - Left column (`<motion.header>` sticky on desktop `lg:sticky lg:top-28 lg:self-start`):
    - Eyebrow `<p>` with `font-mono text-xs font-semibold tracking-[0.2em] text-green-200 uppercase`
    - `<h2 id="philosophy-heading">` with `mt-5 font-sans text-5xl leading-[0.98] font-bold tracking-[-0.04em] text-balance sm:text-6xl xl:text-7xl` rendering `headingPrimary` and `<span className="block text-green-200">{headingAccent}</span>`
    - Lead `<p>` with `mt-6 max-w-sm text-base leading-relaxed text-pretty text-stone-300 sm:text-lg`
  - Right column (`<ol>` with `border-y border-white/15 divide-y divide-white/15`):
    - Each `<motion.li>` uses `grid gap-4 py-8 sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-6 md:py-10` with subtle stagger `delay: index * 0.08`.
    - Index `<span aria-hidden="true">` with `pt-1 font-mono text-xs font-semibold tracking-[0.16em] text-green-200 tabular-nums`.
    - Right cell contains `<h3>` (`font-sans text-xl font-semibold tracking-tight text-stone-100 text-balance sm:text-2xl`), `<p>` (`mt-3 max-w-prose text-base leading-relaxed text-pretty text-stone-300`), and when `link` exists, an `<a>` (`mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-green-200 underline decoration-green-200/40 underline-offset-4 transition-colors hover:text-white hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-200 group`) with `<ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />`.

- [ ] **Step 2: Delete `src/components/philosophy/philosophy.css` and verify zero remaining references**

Remove `src/components/philosophy/philosophy.css`, then run `git grep "philosophy.css"`.  
Expected: No matches.

- [ ] **Step 3: Run full verification checks (`test`, `lint`, `build`)**

Run:
```bash
npm test
npm run lint
npm run build
```
Expected: All three commands exit with code 0 and zero errors/warnings.

- [ ] **Step 4: Commit Task 2**

```bash
git add src/components/philosophy/Philosophy.tsx
git rm src/components/philosophy/philosophy.css
git commit -m "feat(philosophy): redesign section as dark architectural editorial layout"
```

---

### Task 3: Live Visual & Accessibility Verification

**Files:**
- Inspect live rendered app (no expected code changes unless visual/a11y audit surfaces a defect)

- [ ] **Step 1: Start local dev server and inspect `#philosophy` in the browser**

Start `npm run dev` as a background daemon and use the browser subagent to open `http://localhost:5173/#philosophy` at desktop (`1440×900`) and mobile (`390×844`) viewports.

- [ ] **Step 2: Verify layout, contrast, links, and interactions**

Confirm:
- Smooth visual transition from `SelectedWork` (`#090e0c`) → `Philosophy` (`#090e0c` separated by `border-white/15`) → `Contact` (`bg-stone-50`).
- Left intro column stays readable and aligned alongside the 3 numbered principles on desktop; stacks cleanly with zero horizontal overflow at `390px`.
- Only 2 external project links appear (`Code Catch` and `Rawad`), each has `>= 44px` tap height, opens cleanly in a new tab (`target="_blank"`, `rel="noopener noreferrer"`), and shows clear keyboard focus rings.
- Zero console errors or failed network requests.

- [ ] **Step 3: Fix any defects surfaced by verification (if any), re-verify, and stop the dev server**
