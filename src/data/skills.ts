import { projectLinks } from "../lib/project-links.ts";

export type SkillGroupId =
  | "languages"
  | "frontend"
  | "backend"
  | "delivery-ai";

export type SkillIconKey =
  | "typescript"
  | "javascript"
  | "python"
  | "java"
  | "react"
  | "nextjs"
  | "tailwindcss"
  | "shadcn"
  | "tanstack-query"
  | "next-intl"
  | "nodejs"
  | "postgresql"
  | "prisma"
  | "trpc"
  | "better-auth"
  | "uploadthing"
  | "github-actions"
  | "docker"
  | "vercel"
  | "inngest"
  | "groq"
  | "mcp";

export interface SkillItem {
  readonly id: SkillIconKey;
  readonly name: string;
}

export interface SkillProofLink {
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}

export interface SkillGroup {
  readonly id: SkillGroupId;
  readonly label: string;
  readonly summary: string;
  readonly items: readonly SkillItem[];
  readonly proof?: readonly SkillProofLink[];
}

export const skillsIntro = {
  headingPrimary: "Core",
  headingAccent: "stack.",
  lead: "The core tools I use to architect, build, and ship production web applications.",
} as const;

export const skillGroups: readonly SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    summary:
      "Strict typing and clear boundaries across web applications, backend services, and automation scripts.",
    items: [
      { id: "typescript", name: "TypeScript" },
      { id: "javascript", name: "JavaScript" },
      { id: "python", name: "Python" },
      { id: "java", name: "Java" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend & UI",
    summary:
      "Accessible React and Next.js interfaces with structured client and server state, including Arabic and English RTL layouts built at Omnexa.",
    items: [
      { id: "react", name: "React" },
      { id: "nextjs", name: "Next.js" },
      { id: "tailwindcss", name: "Tailwind CSS" },
      { id: "shadcn", name: "shadcn/ui" },
      { id: "tanstack-query", name: "TanStack Query" },
      { id: "next-intl", name: "next-intl" },
    ],
    proof: [
      {
        label: "Used in Rawad",
        href: projectLinks.rawad.live,
        external: true,
      },
    ],
  },
  {
    id: "backend",
    label: "Backend & Data",
    summary:
      "Type-safe APIs, relational schemas, authentication flows, and file uploads built for maintainable products.",
    items: [
      { id: "nodejs", name: "Node.js" },
      { id: "postgresql", name: "PostgreSQL" },
      { id: "prisma", name: "Prisma" },
      { id: "trpc", name: "tRPC" },
      { id: "better-auth", name: "Better Auth" },
      { id: "uploadthing", name: "UploadThing" },
    ],
    proof: [
      {
        label: "Used in Code Catch",
        href: projectLinks.codeCatch.live,
        external: true,
      },
    ],
  },
  {
    id: "delivery-ai",
    label: "Delivery & AI",
    summary:
      "Automated releases, background workflows, and AI integrations using Claude, OpenAI, Groq, and Model Context Protocol.",
    items: [
      { id: "github-actions", name: "GitHub Actions" },
      { id: "docker", name: "Docker" },
      { id: "vercel", name: "Vercel" },
      { id: "inngest", name: "Inngest" },
      { id: "groq", name: "Groq" },
      { id: "mcp", name: "MCP" },
    ],
    proof: [
      {
        label: "Code Catch on GitHub",
        href: projectLinks.codeCatch.source,
        external: true,
      },
    ],
  },
] as const;

export function getAllSkills(): readonly SkillItem[] {
  return skillGroups.flatMap((group) => group.items);
}

export function getAllSkillNames(): readonly string[] {
  return getAllSkills().map((skill) => skill.name);
}
