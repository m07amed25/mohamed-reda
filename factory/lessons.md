# Factory Lessons Learned

Institutional engineering memory captured from review rounds, rework cycles, and human escalations.
The Spec Coordinator and Builder read this file before starting each job so the factory compounds quality over time instead of repeating past mistakes.

## Format

Append concise, concrete, actionable rules (never bloat with raw logs):

```markdown
- **[YYYY-MM-DD | <job-id> | <role>]** <Rule or pitfall to avoid> — *Evidence:* `<file or test>`
```

## Recorded Lessons

<!-- Example: - **[2026-12-04 | 001-dashboard | security]** Always sanitize Markdown hrefs to http/https/mailto/relative paths to prevent `javascript:` XSS — *Evidence:* `factory/dashboard.html` -->
- **[2026-12-11 | 003-tech-skills-showcase-section | ux]** When a `<button>` inside a Radix `TabsContent` panel switches tabs (unmounting itself), always hand focus cleanly to the activated `TabsTrigger` via `requestAnimationFrame` + `.focus({ preventScroll: true })` (with `cancelAnimationFrame` cleanup), never put `tabIndex={0}` on static non-interactive list tiles, and wire `aria-describedby` when `aria-label` overrides button summary copy — *Evidence:* `src/components/skills/TechSkills.tsx`, `tests/skills.test.ts`
