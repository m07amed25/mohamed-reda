# Quickstart & Validation Guide: Tech Skills Showcase Section

**Feature**: `003-tech-skills-showcase-section`  
**References**: [spec.md](./spec.md) | [plan.md](./plan.md) | [data-model.md](./data-model.md) | [research.md](./research.md)

## Prerequisites

- Node.js 24+ (repository already configured for `node --test tests/*.test.ts` and Vite 8)
- Existing repository dependencies installed (`npm install` already completed; zero new dependencies added)

## Automated Verification Commands

Run all three verification gates from repository root (`d:\My Projects\mohamed-reda`):

```powershell
npm test
npm run lint
npm run build
```

### Expected Automated Outcomes

1. **`npm test`**:
   - `tests/skills.test.ts` passes: verifies 71 unique technologies across the 4 exact category counts (`22` Frontend, `20` Backend, `14` CI/CD & DevOps, `15` AI & Agents), zero duplicates, zero placeholder strings, exhaustive icon registry coverage across all 71 `SkillIconKey` values, WCAG AA `>= 4.5:1` contrast of all `brandColor` and `accentColor` hex values against `#090e0c` and `#151a18`, zero `dangerouslySetInnerHTML`, zero external image URLs, and structural/a11y/navigation invariants across `TechSkills.tsx`, `Index.tsx`, `Navbar.tsx`, and `footer.tsx`.
   - `tests/cv.test.ts` passes with updated Navbar numbering (`05` CV, `06` Contact).
   - All other existing tests in `tests/*.test.ts` continue to pass.
2. **`npm run lint`**: Exits `0` with zero ESLint errors and zero warnings.
3. **`npm run build`**: `tsc -b && vite build` exits `0` cleanly with zero TypeScript or bundle errors.

## Manual Visual & Accessibility QA Scenarios

Launch the dev server (`npm run dev`) and verify:

1. **Placement & Stacking**: Scroll from `<About />` down into `#skills` and onward into `<SelectedWork />`. Confirm `#skills` (`z-20`, opaque `#090e0c`) slides smoothly over sticky `<About />` (`z-10`) with no bleed-through.
2. **Interactive Filtering**: Click each of the 5 tabs (`All (71)`, `Frontend (22)`, `Backend (20)`, `CI/CD & DevOps (14)`, `AI & Agents (15)`). Confirm visible cards match the displayed count badge and domain.
3. **Brand Logos & Hover Glow**: Hover across dark-branded technologies (`Next.js`, `GitHub`, `Express`, `Vercel`, `shadcn/ui`, `Radix UI`, `Anthropic`, `Three.js`, `Cursor`, `Ollama`, `ElevenLabs`) and colored brands (`React`, `Claude`, `Claude Code`, `Docker`, `PostgreSQL`, `OpenAI / ChatGPT`, `Google Gemini`, `MCP`, `n8n`, `Zustand`, `Nuqs`, `Auth.js`, `Inngest`, `Groq`, `next-intl`). Confirm every icon is sharp, high-contrast, monochrome at rest, and smoothly illuminates on hover.
4. **Navigation & Deep Link**:
   - Open Navbar -> confirm `01 About`, `02 Skills`, `03 Work`, `04 Philosophy`, `05 CV`, `06 Contact`. Click `02 Skills` to smoothly scroll to `#skills`.
   - Scroll to Footer -> click `Skills` in Explore column -> confirm smooth scroll to `#skills`.
   - Open `/#skills` directly -> confirm immediate scroll to `#skills`.
5. **Keyboard & Reduced Motion**:
   - Navigate tabs with `Tab`, `ArrowRight`, `ArrowLeft`, `Home`, `End`. Confirm clear `focus-visible` outlines.
   - Toggle `prefers-reduced-motion: reduce` in DevTools -> confirm zero transform/fade animations while hover color state still switches cleanly.
6. **Responsive Sweep**: Check `360px`, `768px`, `1024px`, and `1440px` widths -> confirm `document.documentElement.scrollWidth <= window.innerWidth` (0px horizontal overflow) and all tab triggers remain `>= 44px` tall.
