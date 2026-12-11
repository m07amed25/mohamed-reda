# Data Model: Tech Skills Showcase Section

**Feature**: `003-tech-skills-showcase-section`  
**Canonical Data Module**: `src/data/skills.ts` (pure TypeScript — zero React/JSX imports, zero `@/` alias imports, directly runnable under `node --test`)  
**Icon Renderer Module**: `src/components/skills/skill-icons.tsx` + `src/components/skills/brand-icons.tsx`

## TypeScript Interfaces & Types (`src/data/skills.ts`)

All declarations comply strictly with `tsconfig.app.json` (`erasableSyntaxOnly: true`, `verbatimModuleSyntax: true`, `noUnusedLocals: true`, `noUnusedParameters: true`) — using string literal union types and `readonly` arrays with zero TypeScript `enum`s.

```ts
export type SkillCategoryId = "frontend" | "backend" | "devops" | "ai";

export type SkillFilterId = "all" | SkillCategoryId;

export type SkillIconKey =
  // Frontend (22)
  | "react"
  | "nextjs"
  | "typescript"
  | "javascript"
  | "tailwindcss"
  | "html5"
  | "css"
  | "vite"
  | "shadcn"
  | "radix"
  | "tanstack-query"
  | "tanstack-table"
  | "zustand"
  | "nuqs"
  | "react-hook-form"
  | "zod"
  | "framer-motion"
  | "gsap"
  | "threejs"
  | "next-intl"
  | "figma"
  | "testing-library"
  // Backend (20)
  | "nodejs"
  | "nestjs"
  | "springboot"
  | "express"
  | "python"
  | "java"
  | "cpp"
  | "prisma"
  | "postgresql"
  | "neon"
  | "mongodb"
  | "redis"
  | "trpc"
  | "better-auth"
  | "authjs"
  | "pusher"
  | "inngest"
  | "graphql"
  | "firebase"
  | "supabase"
  // CI/CD & DevOps (14)
  | "git"
  | "github"
  | "github-actions"
  | "docker"
  | "vercel"
  | "cloudflare"
  | "linux"
  | "nginx"
  | "postman"
  | "vitest"
  | "jest"
  | "eslint"
  | "pnpm"
  | "npm"
  // AI & Agents (15)
  | "claude"
  | "claude-code"
  | "anthropic"
  | "openai"
  | "gemini"
  | "mcp"
  | "github-copilot"
  | "cursor"
  | "groq"
  | "langchain"
  | "huggingface"
  | "ollama"
  | "n8n"
  | "perplexity"
  | "elevenlabs";

export interface SkillCategory {
  readonly id: SkillCategoryId;
  readonly label: string;
  readonly shortLabel: string;
  readonly eyebrow: string;
  readonly summary: string;
  readonly accentColor: string;
}

export interface TechSkill {
  readonly id: SkillIconKey;
  readonly name: string;
  readonly category: SkillCategoryId;
  readonly roleTag: string;
  readonly iconKey: SkillIconKey;
  readonly brandColor: string;
  readonly featured: boolean;
}

export interface SkillFilterTab {
  readonly id: SkillFilterId;
  readonly label: string;
  readonly count: number;
}
```

## Constrained Fields & Canonical Validation Rules

### Entity: `SkillCategory`

| Field (`Entity.field`) | Type | Constraints |
|---|---|---|
| `SkillCategory.id` | `SkillCategoryId` | Required, unique; exact ordered set `["frontend", "backend", "devops", "ai"]` (length = 4). |
| `SkillCategory.label` | `string` | Required, non-empty, 2–24 chars; exact labels: `"Frontend"`, `"Backend"`, `"CI/CD & DevOps"`, `"AI & Agents"`. |
| `SkillCategory.shortLabel` | `string` | Required, non-empty, 2–14 chars; concise mobile/pill label (`"Frontend"`, `"Backend"`, `"CI/CD"`, `"AI & Agents"`). |
| `SkillCategory.eyebrow` | `string` | Required, non-empty, 2–32 chars; editorial section index/descriptor (e.g., `"01 / Interface"`, `"02 / Systems"`, `"03 / Delivery"`, `"04 / Intelligence"`). |
| `SkillCategory.summary` | `string` | Required, 40–180 chars; concise editorial sentence explaining how Mohamed applies this domain; zero placeholder/lorem copy. |
| `SkillCategory.accentColor` | `string` | Required valid 6-digit hex color (`/^#[0-9A-Fa-f]{6}$/`); >= 4.5:1 WCAG contrast ratio against `#090e0c` and `#151a18`. |

### Entity: `TechSkill`

| Field (`Entity.field`) | Type | Constraints |
|---|---|---|
| `TechSkill.id` | `SkillIconKey` | Required, unique lowercase kebab-case slug across all 71 entries (`71` distinct IDs, zero duplicates). |
| `TechSkill.name` | `string` | Required, non-empty, 2–36 chars; exact canonical display names matching `request.md` (zero duplicates, zero placeholder text). |
| `TechSkill.category` | `SkillCategoryId` | Required; must reference one of the 4 `SkillCategory.id` values with exact totals: `frontend` = 22, `backend` = 20, `devops` = 14, `ai` = 15 (sum = 71). |
| `TechSkill.roleTag` | `string` | Required, non-empty, 3–24 chars (1–3 concise words describing ecosystem role, e.g., `"UI Library"`, `"Agent Protocol"`). |
| `TechSkill.iconKey` | `SkillIconKey` | Required; must match `TechSkill.id` and resolve to a verified React SVG component in `skillIconMap` (`Record<SkillIconKey, SkillIconComponent>`). |
| `TechSkill.brandColor` | `string` | Required valid 6-digit hex color (`/^#[0-9A-Fa-f]{6}$/`); dark-background-safe hex achieving >= 4.5:1 WCAG contrast ratio against both `#090e0c` and `#151a18`. |
| `TechSkill.featured` | `boolean` | Required; marks flagship core-stack technologies (`4`–`6` per category, `20`–`24` total) for subtle bento emphasis while keeping all 71 visible. |

### Derived Entity: `SkillFilterTab`

| Field (`Entity.field`) | Type | Constraints |
|---|---|---|
| `SkillFilterTab.id` | `SkillFilterId` | Exact ordered set `["all", "frontend", "backend", "devops", "ai"]` (length = 5). |
| `SkillFilterTab.label` | `string` | Exact labels: `"All"`, `"Frontend"`, `"Backend"`, `"CI/CD & DevOps"`, `"AI & Agents"`. |
| `SkillFilterTab.count` | `number` | Strictly derived at runtime from `techSkills` (never hardcoded stale literals): `71`, `22`, `20`, `14`, `15`. |

## Exported Helper Functions (`src/data/skills.ts`)

- `skillCategories: readonly SkillCategory[]` — Ordered array of the 4 categories.
- `techSkills: readonly TechSkill[]` — Ordered array of all 71 technologies (featured skills ordered early within each category for crisp bento scannability).
- `getSkillsByCategory(filter: SkillFilterId): readonly TechSkill[]` — Returns all 71 skills when `filter === "all"`, or strictly `techSkills.filter((s) => s.category === filter)` otherwise.
- `getFeaturedSkills(filter?: SkillFilterId): readonly TechSkill[]` — Returns featured skills across all categories or for a specific category.
- `skillFilterTabs: readonly SkillFilterTab[]` — Programmatically computed 5-tab list with exact live counts (`71`, `22`, `20`, `14`, `15`).

## State Transitions (UI Filter Interaction)

- **Initial State**: `activeFilter = "all"` (managed by Radix UI `<Tabs defaultValue="all">`).
- **Tab Selection**: Activating any of the 5 `<TabsTrigger value={tab.id}>` elements via pointer click or keyboard (ArrowLeft / ArrowRight / Home / End / Enter / Space) transitions the active `<TabsContent>` panel to display the corresponding filtered view (`All` overview bento or single-category bento).
- **Tile Interaction State**:
  - Resting: Monochrome logo (`text-stone-300`), subtle `border-white/12`, `bg-white/[0.03]`.
  - Hover / Focus-Visible: Logo illuminates to `var(--skill-accent)` (`TechSkill.brandColor`), border tints with `color-mix(in srgb, var(--skill-accent) 42%, transparent)`, subtle radial glow illuminates behind the icon badge, and elevation transitions smoothly when `prefers-reduced-motion: no-preference`.
