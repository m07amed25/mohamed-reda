import type { ComponentType, SVGProps } from "react";
import { CloudUpload } from "lucide-react";
import { FaJava } from "react-icons/fa6";
import {
  SiBetterauth,
  SiDocker,
  SiGithubactions,
  SiJavascript,
  SiModelcontextprotocol,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiReactquery,
  SiShadcnui,
  SiTailwindcss,
  SiTrpc,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import type { SkillIconKey } from "@/data/skills";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

function NextIntlIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19Zm6.78 6.25h-2.97a13.4 13.4 0 0 0-1.48-3.8 7.82 7.82 0 0 1 4.45 3.8ZM12 4.35c.88 1.13 1.58 2.66 1.97 4.4h-3.94c.39-1.74 1.09-3.27 1.97-4.4Zm-2.33.6a13.4 13.4 0 0 0-1.48 3.8H5.22a7.82 7.82 0 0 1 4.45-3.8ZM4.5 12c0-.58.07-1.15.2-1.7h3.22c-.1.56-.15 1.13-.15 1.7s.05 1.14.15 1.7H4.7a7.4 7.4 0 0 1-.2-1.7Zm.72 3.25h2.97c.31 1.4.82 2.7 1.48 3.8a7.82 7.82 0 0 1-4.45-3.8ZM12 19.65c-.88-1.13-1.58-2.66-1.97-4.4h3.94c-.39 1.74-1.09 3.27-1.97 4.4Zm2.22-5.95H9.78a11.3 11.3 0 0 1 0-3.4h4.44a11.3 11.3 0 0 1 0 3.4Zm.11 5.35c.66-1.1 1.17-2.4 1.48-3.8h2.97a7.82 7.82 0 0 1-4.45 3.8Zm1.75-5.35c.1-.56.15-1.13.15-1.7s-.05-1.14-.15-1.7h3.22c.13.55.2 1.12.2 1.7s-.07 1.15-.2 1.7h-3.22Z"
      />
    </svg>
  );
}

function InngestIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M4.25 4.5h4.2v15h-4.2v-15Zm6.4 0h4.05l5.05 7.5-5.05 7.5h-4.05l5.05-7.5-5.05-7.5Z" />
    </svg>
  );
}

function GroqIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12 3a9 9 0 1 0 9 9v-1.25h-9v2.75h5.72A6.25 6.25 0 1 1 16.4 7.58l1.97-1.97A8.96 8.96 0 0 0 12 3Z" />
    </svg>
  );
}

const skillIconMap: Record<SkillIconKey, IconComponent> = {
  typescript: SiTypescript,
  javascript: SiJavascript,
  python: SiPython,
  java: FaJava,
  react: SiReact,
  nextjs: SiNextdotjs,
  tailwindcss: SiTailwindcss,
  shadcn: SiShadcnui,
  "tanstack-query": SiReactquery,
  "next-intl": NextIntlIcon,
  nodejs: SiNodedotjs,
  postgresql: SiPostgresql,
  prisma: SiPrisma,
  trpc: SiTrpc,
  "better-auth": SiBetterauth,
  uploadthing: CloudUpload,
  "github-actions": SiGithubactions,
  docker: SiDocker,
  vercel: SiVercel,
  inngest: InngestIcon,
  groq: GroqIcon,
  mcp: SiModelcontextprotocol,
};

interface SkillIconProps {
  iconKey: SkillIconKey;
  className?: string;
}

export function SkillIcon({ iconKey, className }: SkillIconProps) {
  const Icon = skillIconMap[iconKey];
  return <Icon aria-hidden="true" focusable="false" className={className} />;
}
