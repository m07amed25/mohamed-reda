# Feature Request — 003-tech-skills-showcase-section

- **Job ID:** `003-tech-skills-showcase-section`
- **Title:** Tech Skills Showcase Section
- **Type:** `feature`
- **Branch:** `factory/003-tech-skills-showcase-section`
- **Base Branch:** `main`
- **Created At:** 2026-12-11T16:28:00+02:00
- **Backlog Source:** Direct `/specforge` invocation

## Verbatim User Request

> /specforge I need to add a section for all my tech skills. in frontend, back end, CI/CD and work with ai. claude and other
>
> Search for a all possiable tech logos. react nextjs tailwind and all icons possiable then lets create the section.

## Clarified User Preferences

1. **Placement & Navigation:** Mount the new Tech Skills section (`#skills`) between **About** and **Selected Work** on the homepage (`src/pages/Index.tsx`), add a **"Skills"** navigation item (`#skills`) in `src/components/Navbar.tsx` (updating numbering cleanly to `01`–`06` and updating footer navigation links in `src/components/ui/footer.tsx`).
2. **Layout & Visual Interaction:** Interactive category tabs / filterable bento grid with official brand logos and a refined monochrome-to-brand-color hover glow matching the portfolio's editorial dark palette (`#090e0c` / `stone-100` / `green-200` accents, `border-white/12`, `bg-white/[0.03]`, `motion-safe:` transitions, WCAG AA contrast, zero horizontal overflow).
3. **4 Core Skill Categories (plus an "All" overview tab/filter):**
   - **Frontend:** React, Next.js, TypeScript, JavaScript, Tailwind CSS, HTML5, CSS, Vite, shadcn/ui, Radix UI, TanStack Query, TanStack Table, Zustand, Nuqs, React Hook Form, Zod, Framer Motion, GSAP, Three.js, next-intl, Figma, React Testing Library
   - **Backend:** Node.js, NestJS, Spring Boot, Express, Python, Java, C++, Prisma ORM, PostgreSQL, Neon DB, MongoDB, Redis, tRPC, Better Auth, Auth.js, Pusher, Inngest, GraphQL, Firebase, Supabase
   - **CI/CD & DevOps:** Git, GitHub, GitHub Actions, Docker, Vercel, Cloudflare, Linux, Nginx, Postman, Vitest, Jest, ESLint, pnpm, npm
   - **AI & Agents:** Claude, Claude Code, Anthropic, OpenAI / ChatGPT, Google Gemini, Model Context Protocol (MCP), GitHub Copilot, Cursor, Groq, LangChain, Hugging Face, Ollama, n8n, Perplexity, ElevenLabs
4. **Tech Logo Sourcing:** Use verified brand vector icons from `react-icons/si` (`react-icons` v5.7.0 is already installed with 3,446 Simple Icons) and `react-icons/fa6` (e.g., `FaJava`), plus crisp minimal inline brand SVGs (`viewBox="0 0 24 24"`) strictly for technologies whose official logo is absent from `react-icons/si` (such as OpenAI, Zustand, Nuqs, Auth.js, Inngest, Groq, TanStack Table, next-intl) so every single skill card renders an authentic, sharp vector logo with zero external CDN requests or broken images.
