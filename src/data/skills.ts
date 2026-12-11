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

export const skillCategories: readonly SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    shortLabel: "Frontend",
    eyebrow: "01 / Interface",
    summary:
      "Accessible React and Next.js interfaces built with strict TypeScript, structured state management, and refined motion.",
    accentColor: "#61DAFB",
  },
  {
    id: "backend",
    label: "Backend",
    shortLabel: "Backend",
    eyebrow: "02 / Systems",
    summary:
      "Type-safe APIs, relational and document databases, authentication flows, and event-driven workflows designed for reliability.",
    accentColor: "#3ECF8E",
  },
  {
    id: "devops",
    label: "CI/CD & DevOps",
    shortLabel: "CI/CD",
    eyebrow: "03 / Delivery",
    summary:
      "Automated verification, containerized builds, edge hosting, and CI pipelines that keep every release fast and repeatable.",
    accentColor: "#F97316",
  },
  {
    id: "ai",
    label: "AI & Agents",
    shortLabel: "AI & Agents",
    eyebrow: "04 / Intelligence",
    summary:
      "Agentic coding workflows, MCP tool integrations, and production LLM features across Claude, Gemini, OpenAI, and local models.",
    accentColor: "#E08B6C",
  },
] as const;

export const techSkills: readonly TechSkill[] = [
  // Frontend (22) — featured core stack ordered first
  {
    id: "react",
    name: "React",
    category: "frontend",
    roleTag: "UI Library",
    iconKey: "react",
    brandColor: "#61DAFB",
    featured: true,
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "frontend",
    roleTag: "Full-Stack Framework",
    iconKey: "nextjs",
    brandColor: "#F5F5F4",
    featured: true,
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "frontend",
    roleTag: "Typed Language",
    iconKey: "typescript",
    brandColor: "#569CD6",
    featured: true,
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    category: "frontend",
    roleTag: "Utility CSS",
    iconKey: "tailwindcss",
    brandColor: "#38BDF8",
    featured: true,
  },
  {
    id: "shadcn",
    name: "shadcn/ui",
    category: "frontend",
    roleTag: "UI System",
    iconKey: "shadcn",
    brandColor: "#F5F5F4",
    featured: true,
  },
  {
    id: "tanstack-query",
    name: "TanStack Query",
    category: "frontend",
    roleTag: "Server State",
    iconKey: "tanstack-query",
    brandColor: "#FF5A6E",
    featured: true,
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "frontend",
    roleTag: "Web Language",
    iconKey: "javascript",
    brandColor: "#F7DF1E",
    featured: false,
  },
  {
    id: "html5",
    name: "HTML5",
    category: "frontend",
    roleTag: "Semantic Markup",
    iconKey: "html5",
    brandColor: "#FB7142",
    featured: false,
  },
  {
    id: "css",
    name: "CSS",
    category: "frontend",
    roleTag: "Modern Styling",
    iconKey: "css",
    brandColor: "#C084FC",
    featured: false,
  },
  {
    id: "vite",
    name: "Vite",
    category: "frontend",
    roleTag: "Build Tool",
    iconKey: "vite",
    brandColor: "#A78BFA",
    featured: false,
  },
  {
    id: "radix",
    name: "Radix UI",
    category: "frontend",
    roleTag: "Accessible Primitives",
    iconKey: "radix",
    brandColor: "#E7E5E4",
    featured: false,
  },
  {
    id: "tanstack-table",
    name: "TanStack Table",
    category: "frontend",
    roleTag: "Headless Tables",
    iconKey: "tanstack-table",
    brandColor: "#38BDF8",
    featured: false,
  },
  {
    id: "zustand",
    name: "Zustand",
    category: "frontend",
    roleTag: "Client State",
    iconKey: "zustand",
    brandColor: "#F59E0B",
    featured: false,
  },
  {
    id: "nuqs",
    name: "Nuqs",
    category: "frontend",
    roleTag: "URL State",
    iconKey: "nuqs",
    brandColor: "#E7E5E4",
    featured: false,
  },
  {
    id: "react-hook-form",
    name: "React Hook Form",
    category: "frontend",
    roleTag: "Form Management",
    iconKey: "react-hook-form",
    brandColor: "#F472B6",
    featured: false,
  },
  {
    id: "zod",
    name: "Zod",
    category: "frontend",
    roleTag: "Schema Validation",
    iconKey: "zod",
    brandColor: "#60A5FA",
    featured: false,
  },
  {
    id: "framer-motion",
    name: "Framer Motion",
    category: "frontend",
    roleTag: "UI Motion",
    iconKey: "framer-motion",
    brandColor: "#C084FC",
    featured: false,
  },
  {
    id: "gsap",
    name: "GSAP",
    category: "frontend",
    roleTag: "Scroll & Timeline",
    iconKey: "gsap",
    brandColor: "#88CE02",
    featured: false,
  },
  {
    id: "threejs",
    name: "Three.js",
    category: "frontend",
    roleTag: "3D WebGL",
    iconKey: "threejs",
    brandColor: "#E7E5E4",
    featured: false,
  },
  {
    id: "next-intl",
    name: "next-intl",
    category: "frontend",
    roleTag: "i18n & RTL/LTR",
    iconKey: "next-intl",
    brandColor: "#60A5FA",
    featured: false,
  },
  {
    id: "figma",
    name: "Figma",
    category: "frontend",
    roleTag: "UI Design",
    iconKey: "figma",
    brandColor: "#F26B5B",
    featured: false,
  },
  {
    id: "testing-library",
    name: "React Testing Library",
    category: "frontend",
    roleTag: "Component Testing",
    iconKey: "testing-library",
    brandColor: "#F87171",
    featured: false,
  },

  // Backend (20) — featured core stack ordered first
  {
    id: "nodejs",
    name: "Node.js",
    category: "backend",
    roleTag: "JS Runtime",
    iconKey: "nodejs",
    brandColor: "#5FA04E",
    featured: true,
  },
  {
    id: "nestjs",
    name: "NestJS",
    category: "backend",
    roleTag: "Modular APIs",
    iconKey: "nestjs",
    brandColor: "#FB5A7A",
    featured: true,
  },
  {
    id: "prisma",
    name: "Prisma ORM",
    category: "backend",
    roleTag: "Type-Safe ORM",
    iconKey: "prisma",
    brandColor: "#818CF8",
    featured: true,
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "backend",
    roleTag: "Relational DB",
    iconKey: "postgresql",
    brandColor: "#60A5FA",
    featured: true,
  },
  {
    id: "trpc",
    name: "tRPC",
    category: "backend",
    roleTag: "End-to-End APIs",
    iconKey: "trpc",
    brandColor: "#38BDF8",
    featured: true,
  },
  {
    id: "springboot",
    name: "Spring Boot",
    category: "backend",
    roleTag: "Java Backend",
    iconKey: "springboot",
    brandColor: "#6DB33F",
    featured: false,
  },
  {
    id: "express",
    name: "Express",
    category: "backend",
    roleTag: "HTTP Server",
    iconKey: "express",
    brandColor: "#F5F5F4",
    featured: false,
  },
  {
    id: "python",
    name: "Python",
    category: "backend",
    roleTag: "Automation & AI",
    iconKey: "python",
    brandColor: "#60A5FA",
    featured: false,
  },
  {
    id: "java",
    name: "Java",
    category: "backend",
    roleTag: "OOP & Systems",
    iconKey: "java",
    brandColor: "#FB923C",
    featured: false,
  },
  {
    id: "cpp",
    name: "C++",
    category: "backend",
    roleTag: "Algorithms",
    iconKey: "cpp",
    brandColor: "#60A5FA",
    featured: false,
  },
  {
    id: "neon",
    name: "Neon DB",
    category: "backend",
    roleTag: "Serverless Postgres",
    iconKey: "neon",
    brandColor: "#00E599",
    featured: false,
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "backend",
    roleTag: "Document DB",
    iconKey: "mongodb",
    brandColor: "#47A248",
    featured: false,
  },
  {
    id: "redis",
    name: "Redis",
    category: "backend",
    roleTag: "Cache & Queues",
    iconKey: "redis",
    brandColor: "#F87171",
    featured: false,
  },
  {
    id: "better-auth",
    name: "Better Auth",
    category: "backend",
    roleTag: "Auth & Sessions",
    iconKey: "better-auth",
    brandColor: "#F5F5F4",
    featured: false,
  },
  {
    id: "authjs",
    name: "Auth.js",
    category: "backend",
    roleTag: "JWT & RBAC",
    iconKey: "authjs",
    brandColor: "#C084FC",
    featured: false,
  },
  {
    id: "pusher",
    name: "Pusher",
    category: "backend",
    roleTag: "Realtime Channels",
    iconKey: "pusher",
    brandColor: "#60A5FA",
    featured: false,
  },
  {
    id: "inngest",
    name: "Inngest",
    category: "backend",
    roleTag: "Event Workflows",
    iconKey: "inngest",
    brandColor: "#A78BFA",
    featured: false,
  },
  {
    id: "graphql",
    name: "GraphQL",
    category: "backend",
    roleTag: "Typed Query API",
    iconKey: "graphql",
    brandColor: "#F472B6",
    featured: false,
  },
  {
    id: "firebase",
    name: "Firebase",
    category: "backend",
    roleTag: "App Platform",
    iconKey: "firebase",
    brandColor: "#FFCA28",
    featured: false,
  },
  {
    id: "supabase",
    name: "Supabase",
    category: "backend",
    roleTag: "Postgres BaaS",
    iconKey: "supabase",
    brandColor: "#3ECF8E",
    featured: false,
  },

  // CI/CD & DevOps (14) — featured core stack ordered first
  {
    id: "git",
    name: "Git",
    category: "devops",
    roleTag: "Version Control",
    iconKey: "git",
    brandColor: "#F97316",
    featured: true,
  },
  {
    id: "github",
    name: "GitHub",
    category: "devops",
    roleTag: "Code & Reviews",
    iconKey: "github",
    brandColor: "#F5F5F4",
    featured: true,
  },
  {
    id: "github-actions",
    name: "GitHub Actions",
    category: "devops",
    roleTag: "CI/CD Pipelines",
    iconKey: "github-actions",
    brandColor: "#60A5FA",
    featured: true,
  },
  {
    id: "docker",
    name: "Docker",
    category: "devops",
    roleTag: "Containers",
    iconKey: "docker",
    brandColor: "#38BDF8",
    featured: true,
  },
  {
    id: "vercel",
    name: "Vercel",
    category: "devops",
    roleTag: "Edge Hosting",
    iconKey: "vercel",
    brandColor: "#F5F5F4",
    featured: true,
  },
  {
    id: "cloudflare",
    name: "Cloudflare",
    category: "devops",
    roleTag: "Edge & DNS",
    iconKey: "cloudflare",
    brandColor: "#F38020",
    featured: false,
  },
  {
    id: "linux",
    name: "Linux",
    category: "devops",
    roleTag: "Server OS",
    iconKey: "linux",
    brandColor: "#FCC624",
    featured: false,
  },
  {
    id: "nginx",
    name: "Nginx",
    category: "devops",
    roleTag: "Reverse Proxy",
    iconKey: "nginx",
    brandColor: "#22C55E",
    featured: false,
  },
  {
    id: "postman",
    name: "Postman",
    category: "devops",
    roleTag: "API Testing",
    iconKey: "postman",
    brandColor: "#FF6C37",
    featured: false,
  },
  {
    id: "vitest",
    name: "Vitest",
    category: "devops",
    roleTag: "Fast Unit Tests",
    iconKey: "vitest",
    brandColor: "#A3E635",
    featured: false,
  },
  {
    id: "jest",
    name: "Jest",
    category: "devops",
    roleTag: "Test Runner",
    iconKey: "jest",
    brandColor: "#F472B6",
    featured: false,
  },
  {
    id: "eslint",
    name: "ESLint",
    category: "devops",
    roleTag: "Static Analysis",
    iconKey: "eslint",
    brandColor: "#818CF8",
    featured: false,
  },
  {
    id: "pnpm",
    name: "pnpm",
    category: "devops",
    roleTag: "Package Manager",
    iconKey: "pnpm",
    brandColor: "#F69220",
    featured: false,
  },
  {
    id: "npm",
    name: "npm",
    category: "devops",
    roleTag: "Package Registry",
    iconKey: "npm",
    brandColor: "#F87171",
    featured: false,
  },

  // AI & Agents (15) — featured core stack ordered first
  {
    id: "claude",
    name: "Claude",
    category: "ai",
    roleTag: "AI Reasoning",
    iconKey: "claude",
    brandColor: "#E08B6C",
    featured: true,
  },
  {
    id: "claude-code",
    name: "Claude Code",
    category: "ai",
    roleTag: "Agentic Coding",
    iconKey: "claude-code",
    brandColor: "#EA9A7C",
    featured: true,
  },
  {
    id: "anthropic",
    name: "Anthropic",
    category: "ai",
    roleTag: "AI Models & API",
    iconKey: "anthropic",
    brandColor: "#E6D5C3",
    featured: true,
  },
  {
    id: "openai",
    name: "OpenAI / ChatGPT",
    category: "ai",
    roleTag: "LLMs & APIs",
    iconKey: "openai",
    brandColor: "#34D399",
    featured: true,
  },
  {
    id: "gemini",
    name: "Google Gemini",
    category: "ai",
    roleTag: "Multimodal AI",
    iconKey: "gemini",
    brandColor: "#60A5FA",
    featured: true,
  },
  {
    id: "mcp",
    name: "Model Context Protocol (MCP)",
    category: "ai",
    roleTag: "Agent Protocol",
    iconKey: "mcp",
    brandColor: "#E2E8F0",
    featured: true,
  },
  {
    id: "github-copilot",
    name: "GitHub Copilot",
    category: "ai",
    roleTag: "AI Pair Coding",
    iconKey: "github-copilot",
    brandColor: "#93C5FD",
    featured: false,
  },
  {
    id: "cursor",
    name: "Cursor",
    category: "ai",
    roleTag: "AI Code Editor",
    iconKey: "cursor",
    brandColor: "#F5F5F4",
    featured: false,
  },
  {
    id: "groq",
    name: "Groq",
    category: "ai",
    roleTag: "Fast Inference",
    iconKey: "groq",
    brandColor: "#FB923C",
    featured: false,
  },
  {
    id: "langchain",
    name: "LangChain",
    category: "ai",
    roleTag: "Agent Orchestration",
    iconKey: "langchain",
    brandColor: "#4ADE80",
    featured: false,
  },
  {
    id: "huggingface",
    name: "Hugging Face",
    category: "ai",
    roleTag: "Open AI Hub",
    iconKey: "huggingface",
    brandColor: "#FFD21E",
    featured: false,
  },
  {
    id: "ollama",
    name: "Ollama",
    category: "ai",
    roleTag: "Local LLMs",
    iconKey: "ollama",
    brandColor: "#F5F5F4",
    featured: false,
  },
  {
    id: "n8n",
    name: "n8n",
    category: "ai",
    roleTag: "AI Automation",
    iconKey: "n8n",
    brandColor: "#FB7185",
    featured: false,
  },
  {
    id: "perplexity",
    name: "Perplexity",
    category: "ai",
    roleTag: "AI Research",
    iconKey: "perplexity",
    brandColor: "#22D3EE",
    featured: false,
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    category: "ai",
    roleTag: "Voice AI",
    iconKey: "elevenlabs",
    brandColor: "#F5F5F4",
    featured: false,
  },
] as const;

export function getSkillsByCategory(
  filter: SkillFilterId,
): readonly TechSkill[] {
  if (filter === "all") {
    return techSkills;
  }
  return techSkills.filter((skill) => skill.category === filter);
}

export function getFeaturedSkills(
  filter: SkillFilterId = "all",
): readonly TechSkill[] {
  return getSkillsByCategory(filter).filter((skill) => skill.featured);
}

export const skillFilterTabs: readonly SkillFilterTab[] = [
  {
    id: "all",
    label: "All",
    count: techSkills.length,
  },
  ...skillCategories.map((category) => ({
    id: category.id,
    label: category.label,
    count: getSkillsByCategory(category.id).length,
  })),
] as const;
