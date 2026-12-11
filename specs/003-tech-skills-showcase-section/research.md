# Phase 0 Research: Tech Skills Showcase Section

**Feature**: `003-tech-skills-showcase-section`  
**Date**: 2026-12-11

## Architectural & Technical Decisions

### Decision 1: Pure Static Data Module + Separate Icon Registry
- **Decision**: Keep `src/data/skills.ts` 100% pure TypeScript (interfaces, `as const` metadata, arrays, helper selectors, zero JSX/React imports, zero `@/` path aliases) and map each skill's strongly typed `iconKey: SkillIconKey` to its React vector component in `src/components/skills/skill-icons.tsx` (with bespoke inline SVGs in `src/components/skills/brand-icons.tsx`).
- **Rationale**: The project's test runner (`npm test` -> `node --test tests/*.test.ts`) executes tests directly under Node 24's native TypeScript strip-types without a Vite/JSX bundler. Keeping `src/data/skills.ts` pure TypeScript allows `tests/skills.test.ts` to import and assert directly on `skillCategories`, `techSkills`, and helper functions (matching `src/data/cv.ts` and `tests/cv.test.ts`). Using `Record<SkillIconKey, IconComponent>` in `skill-icons.tsx` guarantees compile-time exhaustiveness under `tsc -b` (`erasableSyntaxOnly: true`, `verbatimModuleSyntax: true`).
- **Alternatives Considered**:
  - Storing JSX `logo: <SiReact />` directly in `src/data/skills.ts` — rejected because Node's native test runner cannot execute `.tsx` or bundle `react-icons` JSX directly without extra test harness tooling.
  - Loading SVGs from Simple Icons CDN (`cdn.simpleicons.org`) — rejected due to external runtime network dependency, offline/CSP fragility, and risk of broken images.

### Decision 2: 100% Verified Local Vector Logo Sourcing (`react-icons` v5.7.0 + 6 Bespoke Inline SVGs)
- **Decision**: Source 65 of 71 official brand icons from already-installed `react-icons` v5.7.0 (`63` from `react-icons/si`, `1` from `react-icons/fa6`, `1` from `react-icons/ri`) and author `6` minimal static JSX inline SVG components (`viewBox="0 0 24 24"`, `fill="currentColor"`, zero `dangerouslySetInnerHTML`) in `src/components/skills/brand-icons.tsx` strictly for the 6 technologies absent from `react-icons`.
- **Rationale**: Zero new npm dependencies (`FR-009`), zero external CDN calls (`FR-005`), crisp vector scaling at every DPR, and 100% Node-verified export names (catching tricky casings like `SiN8N`, `SiCss` instead of removed `SiCss3`, `SiReacttable`, `SiClaudecode`, `SiModelcontextprotocol`, `FaJava`, and `RiOpenaiFill`).
- **Alternatives Considered**:
  - Falling back to generic Lucide icons (`Cpu`, `Workflow`, `Globe`) — rejected because the user explicitly requested authentic tech brand logos across the full stack.
  - Installing additional icon packages (`@icons-pack/react-simple-icons`, `simple-icons`) — rejected because `react-icons` v5.7.0 already bundles Simple Icons and Remix/FA6 icons.

### Decision 3: Reuse Existing Radix UI `Tabs` & `Badge` Primitives + CSS Custom Property Brand Glow
- **Decision**: Reuse `src/components/ui/tabs.tsx` (backed by `radix-ui` v1.8.1) and `src/components/ui/badge.tsx` for the 5-tab interactive filter (`All`, `Frontend`, `Backend`, `CI/CD & DevOps`, `AI & Agents`), and drive the monochrome-to-brand-color hover/focus glow via a per-tile CSS custom property (`--skill-accent`) paired with scoped styling in `src/components/skills/tech-skills.css` and Tailwind `motion-safe:` utilities.
- **Rationale**: Reusing Radix UI `Tabs` provides battle-tested WAI-ARIA `tablist`/`tab`/`tabpanel` keyboard navigation (ArrowLeft, ArrowRight, Home, End, automatic activation) and visual cohesion with `CvSection.tsx`. Using a CSS custom property (`--skill-accent`) avoids Tailwind dynamic class purging issues, keeps inline style objects minimal and CSP-clean (a single validated hex color variable), and lets monochrome resting icons (`text-stone-300`) smoothly illuminate to `var(--skill-accent)` with subtle `color-mix(in srgb, var(--skill-accent) 16%, transparent)` radial glow and border highlight on `:hover` and `:focus-visible`.
- **Alternatives Considered**:
  - Custom `useState` button bar without ARIA tablist behavior — rejected because Radix UI Tabs already exists in `src/components/ui/tabs.tsx` and enforces full WAI-ARIA keyboard compliance.
  - Rendering all logos in bright full color at rest — rejected because 71 simultaneous saturated colors clash with the portfolio's restrained editorial dark aesthetic (`#090e0c` / `stone-100` / `green-200`).

### Decision 4: Dark-Background-Safe Brand Color Tuning (WCAG AA >= 4.5:1)
- **Decision**: Tune every skill's `brandColor` hex value so it preserves recognizable brand hue while achieving >= 4.5:1 WCAG contrast against both `#090e0c` (section background) and `#151a18` (elevated card surface).
- **Rationale**: Pure-black/near-black brand marks (Next.js, GitHub, Express, Vercel, shadcn/ui, Radix UI, Three.js, Better Auth, Cursor, Ollama, ElevenLabs) and dark navy/forest marks (PostgreSQL, Prisma, Python, C++, CSS, Zod, LangChain, ESLint) would become illegible on `#090e0c`. High-luminance neutral/tinted variants (`#F5F5F4`, `#E7E5E4`, `#E6D5C3`, `#60A5FA`, `#818CF8`, `#C084FC`, `#4ADE80`) preserve brand recognition while guaranteeing crisp contrast verified programmatically in `tests/skills.test.ts`.
- **Alternatives Considered**:
  - Putting white circular pills behind every icon — rejected because it creates visual noise and breaks the cohesive dark editorial bento surface.

### Decision 5: Bento Grid Composition for `All` vs Category Tabs
- **Decision**:
  - In the **`All`** tab: render a **Core Stack Bento Header** highlighting featured flagship technologies across all 4 pillars (2x2 or 4-column editorial category overview cards with flagship pills + domain summary + direct category count), followed by the **4 Domain Bento Sections** (each pairing a sticky/accented domain summary header card with a responsive bento tile grid where featured flagship skills can display a subtle `Core` indicator or wider bento emphasis on desktop while preserving crisp alignment).
  - In each **single-category tab** (`Frontend`, `Backend`, `CI/CD & DevOps`, `AI & Agents`): render a focused **Domain Bento Banner** (eyebrow, title, concise description, total count, and featured core highlight strip) directly above a responsive multi-column bento grid of that domain's skill tiles (with featured flagship skills placed first in the grid and subtly highlighted with a `Core` accent dot/pill).
- **Rationale**: Gives recruiters both a fast executive overview ("What is Mohamed's flagship stack across Frontend, Backend, DevOps, and AI?") and complete scannable proof of all 71 tools without walls of unorganized badges.

### Decision 6: Stacking Context & Navigation Integration
- **Decision**: Mount `<TechSkills />` directly between `<About />` and `<div className="relative z-20"><SelectedWork /></div>` in `src/pages/Index.tsx`, giving `<section id="skills">` `dark relative z-20 border-t border-white/15 bg-[#090e0c]`. Update `src/components/Navbar.tsx` to `01` About, `02` Skills (`#skills`), `03` Work, `04` Philosophy, `05` CV, `06` Contact; add `{ label: "Skills", href: "#skills" }` to `src/components/ui/footer.tsx`; update `tests/cv.test.ts` navbar number assertions (`05` CV, `06` Contact).
- **Rationale**: `<About />` uses `z-10 lg:sticky lg:bottom-0`; `relative z-20` with opaque `bg-[#090e0c]` guarantees `<TechSkills />` cleanly covers `<About />` on scroll, identical to `<SelectedWork />`, `<Philosophy />`, and `<CvSection />`.

---

## Verified 71-Technology Icon & Brand Color Registry

All `react-icons/si`, `react-icons/fa6`, and `react-icons/ri` exports below were verified via `node -e` against the installed `react-icons@5.7.0` package on 2026-12-11 (`typeof mod[symbol] === "function"`), and all 71 hex colors were verified to exceed **4.5:1 WCAG AA contrast** against both `#090e0c` and `#151a18`.

### Summary Counts
- **Total Technologies**: 71
- **`react-icons/si`**: 63 verified exports
- **`react-icons/fa6`**: 1 verified export (`FaJava`)
- **`react-icons/ri`**: 1 verified export (`RiOpenaiFill`)
- **Bespoke Inline SVGs (`src/components/skills/brand-icons.tsx`)**: 6 (`ZustandIcon`, `NuqsIcon`, `NextIntlIcon`, `AuthJsIcon`, `InngestIcon`, `GroqIcon`)

### 1. Frontend (22 Technologies)

| # | `id` / `iconKey` | Display Name | Role Tag | Featured | Source Package / Component | Dark-Safe `brandColor` |
|---|---|---|---|---|---|---|
| 1 | `react` | React | UI Library | Yes | `react-icons/si` → `SiReact` | `#61DAFB` |
| 2 | `nextjs` | Next.js | Full-Stack Framework | Yes | `react-icons/si` → `SiNextdotjs` | `#F5F5F4` |
| 3 | `typescript` | TypeScript | Typed Language | Yes | `react-icons/si` → `SiTypescript` | `#569CD6` |
| 4 | `javascript` | JavaScript | Web Language | No | `react-icons/si` → `SiJavascript` | `#F7DF1E` |
| 5 | `tailwindcss` | Tailwind CSS | Utility CSS | Yes | `react-icons/si` → `SiTailwindcss` | `#38BDF8` |
| 6 | `html5` | HTML5 | Semantic Markup | No | `react-icons/si` → `SiHtml5` | `#FB7142` |
| 7 | `css` | CSS | Modern Styling | No | `react-icons/si` → `SiCss` | `#C084FC` |
| 8 | `vite` | Vite | Build Tool | No | `react-icons/si` → `SiVite` | `#A78BFA` |
| 9 | `shadcn` | shadcn/ui | UI System | Yes | `react-icons/si` → `SiShadcnui` | `#F5F5F4` |
| 10 | `radix` | Radix UI | Accessible Primitives | No | `react-icons/si` → `SiRadixui` | `#E7E5E4` |
| 11 | `tanstack-query` | TanStack Query | Server State | Yes | `react-icons/si` → `SiReactquery` | `#FF5A6E` |
| 12 | `tanstack-table` | TanStack Table | Headless Tables | No | `react-icons/si` → `SiReacttable` | `#38BDF8` |
| 13 | `zustand` | Zustand | Client State | No | Inline SVG → `ZustandIcon` | `#F59E0B` |
| 14 | `nuqs` | Nuqs | URL State | No | Inline SVG → `NuqsIcon` | `#E7E5E4` |
| 15 | `react-hook-form` | React Hook Form | Form Management | No | `react-icons/si` → `SiReacthookform` | `#F472B6` |
| 16 | `zod` | Zod | Schema Validation | No | `react-icons/si` → `SiZod` | `#60A5FA` |
| 17 | `framer-motion` | Framer Motion | UI Motion | No | `react-icons/si` → `SiFramer` | `#C084FC` |
| 18 | `gsap` | GSAP | Scroll & Timeline | No | `react-icons/si` → `SiGsap` | `#88CE02` |
| 19 | `threejs` | Three.js | 3D WebGL | No | `react-icons/si` → `SiThreedotjs` | `#E7E5E4` |
| 20 | `next-intl` | next-intl | i18n & RTL/LTR | No | Inline SVG → `NextIntlIcon` | `#60A5FA` |
| 21 | `figma` | Figma | UI Design | No | `react-icons/si` → `SiFigma` | `#F26B5B` |
| 22 | `testing-library` | React Testing Library | Component Testing | No | `react-icons/si` → `SiTestinglibrary` | `#F87171` |

### 2. Backend (20 Technologies)

| # | `id` / `iconKey` | Display Name | Role Tag | Featured | Source Package / Component | Dark-Safe `brandColor` |
|---|---|---|---|---|---|---|
| 23 | `nodejs` | Node.js | JS Runtime | Yes | `react-icons/si` → `SiNodedotjs` | `#5FA04E` |
| 24 | `nestjs` | NestJS | Modular APIs | Yes | `react-icons/si` → `SiNestjs` | `#FB5A7A` |
| 25 | `springboot` | Spring Boot | Java Backend | No | `react-icons/si` → `SiSpringboot` | `#6DB33F` |
| 26 | `express` | Express | HTTP Server | No | `react-icons/si` → `SiExpress` | `#F5F5F4` |
| 27 | `python` | Python | Automation & AI | No | `react-icons/si` → `SiPython` | `#60A5FA` |
| 28 | `java` | Java | OOP & Systems | No | `react-icons/fa6` → `FaJava` | `#FB923C` |
| 29 | `cpp` | C++ | Algorithms | No | `react-icons/si` → `SiCplusplus` | `#60A5FA` |
| 30 | `prisma` | Prisma ORM | Type-Safe ORM | Yes | `react-icons/si` → `SiPrisma` | `#818CF8` |
| 31 | `postgresql` | PostgreSQL | Relational DB | Yes | `react-icons/si` → `SiPostgresql` | `#60A5FA` |
| 32 | `neon` | Neon DB | Serverless Postgres | No | `react-icons/si` → `SiNeon` | `#00E599` |
| 33 | `mongodb` | MongoDB | Document DB | No | `react-icons/si` → `SiMongodb` | `#47A248` |
| 34 | `redis` | Redis | Cache & Queues | No | `react-icons/si` → `SiRedis` | `#F87171` |
| 35 | `trpc` | tRPC | End-to-End APIs | Yes | `react-icons/si` → `SiTrpc` | `#38BDF8` |
| 36 | `better-auth` | Better Auth | Auth & Sessions | No | `react-icons/si` → `SiBetterauth` | `#F5F5F4` |
| 37 | `authjs` | Auth.js | JWT & RBAC | No | Inline SVG → `AuthJsIcon` | `#C084FC` |
| 38 | `pusher` | Pusher | Realtime Channels | No | `react-icons/si` → `SiPusher` | `#60A5FA` |
| 39 | `inngest` | Inngest | Event Workflows | No | Inline SVG → `InngestIcon` | `#A78BFA` |
| 40 | `graphql` | GraphQL | Typed Query API | No | `react-icons/si` → `SiGraphql` | `#F472B6` |
| 41 | `firebase` | Firebase | App Platform | No | `react-icons/si` → `SiFirebase` | `#FFCA28` |
| 42 | `supabase` | Supabase | Postgres BaaS | No | `react-icons/si` → `SiSupabase` | `#3ECF8E` |

### 3. CI/CD & DevOps (14 Technologies)

| # | `id` / `iconKey` | Display Name | Role Tag | Featured | Source Package / Component | Dark-Safe `brandColor` |
|---|---|---|---|---|---|---|
| 43 | `git` | Git | Version Control | Yes | `react-icons/si` → `SiGit` | `#F97316` |
| 44 | `github` | GitHub | Code & Reviews | Yes | `react-icons/si` → `SiGithub` | `#F5F5F4` |
| 45 | `github-actions` | GitHub Actions | CI/CD Pipelines | Yes | `react-icons/si` → `SiGithubactions` | `#60A5FA` |
| 46 | `docker` | Docker | Containers | Yes | `react-icons/si` → `SiDocker` | `#38BDF8` |
| 47 | `vercel` | Vercel | Edge Hosting | Yes | `react-icons/si` → `SiVercel` | `#F5F5F4` |
| 48 | `cloudflare` | Cloudflare | Edge & DNS | No | `react-icons/si` → `SiCloudflare` | `#F38020` |
| 49 | `linux` | Linux | Server OS | No | `react-icons/si` → `SiLinux` | `#FCC624` |
| 50 | `nginx` | Nginx | Reverse Proxy | No | `react-icons/si` → `SiNginx` | `#22C55E` |
| 51 | `postman` | Postman | API Testing | No | `react-icons/si` → `SiPostman` | `#FF6C37` |
| 52 | `vitest` | Vitest | Fast Unit Tests | No | `react-icons/si` → `SiVitest` | `#A3E635` |
| 53 | `jest` | Jest | Test Runner | No | `react-icons/si` → `SiJest` | `#F472B6` |
| 54 | `eslint` | ESLint | Static Analysis | No | `react-icons/si` → `SiEslint` | `#818CF8` |
| 55 | `pnpm` | pnpm | Package Manager | No | `react-icons/si` → `SiPnpm` | `#F69220` |
| 56 | `npm` | npm | Package Registry | No | `react-icons/si` → `SiNpm` | `#F87171` |

### 4. AI & Agents (15 Technologies)

| # | `id` / `iconKey` | Display Name | Role Tag | Featured | Source Package / Component | Dark-Safe `brandColor` |
|---|---|---|---|---|---|---|
| 57 | `claude` | Claude | AI Reasoning | Yes | `react-icons/si` → `SiClaude` | `#E08B6C` |
| 58 | `claude-code` | Claude Code | Agentic Coding | Yes | `react-icons/si` → `SiClaudecode` | `#EA9A7C` |
| 59 | `anthropic` | Anthropic | AI Models & API | Yes | `react-icons/si` → `SiAnthropic` | `#E6D5C3` |
| 60 | `openai` | OpenAI / ChatGPT | LLMs & APIs | Yes | `react-icons/ri` → `RiOpenaiFill` | `#34D399` |
| 61 | `gemini` | Google Gemini | Multimodal AI | Yes | `react-icons/si` → `SiGooglegemini` | `#60A5FA` |
| 62 | `mcp` | Model Context Protocol (MCP) | Agent Protocol | Yes | `react-icons/si` → `SiModelcontextprotocol` | `#E2E8F0` |
| 63 | `github-copilot` | GitHub Copilot | AI Pair Coding | No | `react-icons/si` → `SiGithubcopilot` | `#93C5FD` |
| 64 | `cursor` | Cursor | AI Code Editor | No | `react-icons/si` → `SiCursor` | `#F5F5F4` |
| 65 | `groq` | Groq | Fast Inference | No | Inline SVG → `GroqIcon` | `#FB923C` |
| 66 | `langchain` | LangChain | Agent Orchestration | No | `react-icons/si` → `SiLangchain` | `#4ADE80` |
| 67 | `huggingface` | Hugging Face | Open AI Hub | No | `react-icons/si` → `SiHuggingface` | `#FFD21E` |
| 68 | `ollama` | Ollama | Local LLMs | No | `react-icons/si` → `SiOllama` | `#F5F5F4` |
| 69 | `n8n` | n8n | AI Automation | No | `react-icons/si` → `SiN8N` | `#FB7185` |
| 70 | `perplexity` | Perplexity | AI Research | No | `react-icons/si` → `SiPerplexity` | `#22D3EE` |
| 71 | `elevenlabs` | ElevenLabs | Voice AI | No | `react-icons/si` → `SiElevenlabs` | `#F5F5F4` |
