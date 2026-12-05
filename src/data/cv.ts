export interface CvContactLink {
  label: string;
  value: string;
  href: string;
  kind: "email" | "phone" | "linkedin" | "github";
  external?: boolean;
}

export interface CvProfile {
  fullName: string;
  role: string;
  location: string;
  summary: string;
  pdfPath: string;
  pdfDownloadName: string;
  contacts: readonly CvContactLink[];
}

export interface CvExperienceItem {
  company: string;
  role: string;
  period: string;
  skills: readonly string[];
  highlights: readonly string[];
}

export interface CvEducationItem {
  degree: string;
  institution: string;
  period: string;
  grade: string;
  highlights: readonly string[];
}

export interface CvSkillSubgroup {
  label: string;
  items: readonly string[];
}

export interface CvSkillDomain {
  title: string;
  subgroups?: readonly CvSkillSubgroup[];
  items?: readonly string[];
  description?: string;
}

export interface CvProjectItem {
  name: string;
  pdfName: string;
  subtitle?: string;
  liveUrl: string;
  githubUrl: string;
  features: readonly string[];
}

export interface CvActivityItem {
  organization: string;
  role: string;
  period: string;
}

export interface CvPersonalSkillItem {
  skill: string;
  context: string;
}

export interface CvData {
  profile: CvProfile;
  education: readonly CvEducationItem[];
  experience: readonly CvExperienceItem[];
  technicalSkills: readonly CvSkillDomain[];
  projects: readonly CvProjectItem[];
  activities: readonly CvActivityItem[];
  personalSkills: readonly CvPersonalSkillItem[];
}

export const cvData: CvData = {
  profile: {
    fullName: "Mohamed Reda Ali",
    role: "Front-End & Full-Stack Developer",
    location: "Dakhlyia – Mansoura",
    summary:
      "Computer Science graduate from Mansoura University specializing in front-end development. I build responsive, dynamic web applications with React.js, Next.js, and TypeScript, and I'm currently gaining production experience through a paid internship at Omnexa, where I work on scalable dashboards, RBAC, and multi-language UI systems. I enjoy solving real front-end problems and continuously sharpening my skills with modern frameworks and tools.",
    pdfPath: "/Mohamed-Reda-Ali-CV.pdf",
    pdfDownloadName: "Mohamed-Reda-Ali-CV.pdf",
    contacts: [
      {
        label: "Email",
        value: "m07hamedreda25@gmail.com",
        href: "mailto:m07hamedreda25@gmail.com",
        kind: "email",
      },
      {
        label: "Phone",
        value: "+201068145227",
        href: "tel:+201068145227",
        kind: "phone",
      },
      {
        label: "LinkedIn",
        value: "linkedin.com/in/mohamed-reda-ali",
        href: "https://www.linkedin.com/in/mohamed-reda-ali",
        kind: "linkedin",
        external: true,
      },
      {
        label: "GitHub",
        value: "github.com/m07amed25",
        href: "https://github.com/m07amed25/",
        kind: "github",
        external: true,
      },
    ],
  },
  experience: [
    {
      company: "Omnexa",
      role: "Front-End Developer (Paid Internship)",
      period: "Jul 2026 – Oct 2026",
      skills: [
        "ReactJs",
        "NextJs",
        "TypeScript",
        "TanStack Query",
        "Zustand",
        "Nuqs",
        "Tailwind CSS",
        "Next-intl",
        "React Hook Form",
      ],
      highlights: [
        "Architected a scalable, high-performance admin dashboard using Next.js 16 (App Router) and React 19, leveraging React Server Components (RSC) to minimize client bundle size and optimize load performance.",
        "Engineered client/server state separation using TanStack Query v5 for background revalidation and caching, Zustand for UI state, and Nuqs for bookmarkable, URL-driven search and filter state.",
        "Built reusable, headless data tables using TanStack Table v8 with server-side pagination, sorting, and multi-facet filtering, integrated with SheetJS (XLSX) and React-PDF for dynamic export generation.",
        "Implemented a multi-language (Arabic/English) setup via next-intl, enforcing RTL/LTR layout adaptivity using Tailwind CSS logical spacing properties (ms-, me-, ps-, pe-) for local UX compliance.",
        "Streamlined form handling and validation with React Hook Form and Zod, combined with Auth.js (v5) for secure JWT session management, Role-Based Access Control (RBAC), and automated Axios interceptors.",
      ],
    },
  ],
  education: [
    {
      degree: "Computer Science",
      institution: "Mansoura University",
      period: "Oct 2022 – Jul 2026",
      grade: "Good",
      highlights: [
        "Studied core subjects including Data Structures, Operating Systems, Software Engineering, and Programming Language Design.",
        "Gained hands-on experience in C#, OOP, Assembly Language, and Digital Signal Processing.",
        "Developed skills in building web applications, API integration, and application state management using modern frameworks.",
        "Experienced in version control (Git) and collaborative development workflows.",
      ],
    },
  ],
  technicalSkills: [
    {
      title: "Front-End",
      subgroups: [
        {
          label: "Programming",
          items: ["JavaScript", "TypeScript", "ES6+", "HTML", "CSS", "OOP"],
        },
        {
          label: "Frameworks & Libraries",
          items: [
            "React",
            "Next.js",
            "Tailwind CSS",
            "Shadcn UI",
            "Spring (Java)",
          ],
        },
        {
          label: "Database",
          items: ["Prisma ORM", "Neon DB"],
        },
        {
          label: "UI/UX & Tools",
          items: [
            "Figma",
            "Responsive Design",
            "Component-Based Architecture",
          ],
        },
        {
          label: "Testing & DevTools",
          items: ["Chrome DevTools", "React Testing Library"],
        },
      ],
    },
    {
      title: "Back-End",
      subgroups: [
        {
          label: "Programming",
          items: ["JavaScript", "TypeScript", "Java", "C++"],
        },
        {
          label: "Frameworks",
          items: ["Node.js", "NestJS", "Spring (Spring Boot)"],
        },
        {
          label: "Database",
          items: ["MongoDB", "NeonDB", "PostgreSQL", "DBMS"],
        },
      ],
    },
    {
      title: "Version Control",
      items: ["Git", "GitHub (Collaborative development)"],
    },
    {
      title: "Communication",
      description:
        "Strong written and visual communication, presenting design rationale clearly.",
    },
  ],
  projects: [
    {
      name: "DevReview-AI",
      pdfName: "DevReview-AI (AI Code Review System from GitHub)",
      subtitle: "AI Code Review System from GitHub",
      liveUrl: "https://codecatch.dev",
      githubUrl: "https://github.com/m07amed25/DevReview-AI",
      features: [
        "Developed a full-stack code review platform using Next.js, TypeScript, and Prisma, enabling collaborative code analysis and feedback workflows.",
        "Integrated authentication, team management, and GitHub repository connectivity for seamless user onboarding and secure access control.",
        "Implemented real-time features such as collaborative review sessions and notifications using Pusher and Inngest event-driven architecture.",
      ],
    },
    {
      name: "Rawad - رواد",
      pdfName: "Rawad",
      subtitle: "Online Exam & Learning Platform",
      liveUrl: "https://rawad-mu.vercel.app",
      githubUrl: "https://github.com/m07amed25/rawad",
      features: [
        "Developed a full-stack web app using Next.js and TypeScript with role-based dashboards for students and teachers.",
        "Implemented secure authentication, onboarding, and profile management workflows.",
        "Built exam management features: creation, grading, proctoring, and real-time results.",
        "Utilized Prisma ORM for efficient and reliable database operations.",
        "Designed and maintained reusable, responsive UI components for a modern user experience.",
      ],
    },
  ],
  activities: [
    {
      organization: "Mega Team MU",
      role: "Member",
      period: "2022 – March, 2025",
    },
    {
      organization: "CAT Reloaded MU",
      role: "Member",
      period: "2025 – Feb, Present",
    },
  ],
  personalSkills: [
    {
      skill: "Communication Skills",
      context: "Mega Team MU",
    },
    {
      skill: "Teamwork",
      context: "Mega Team MU",
    },
    {
      skill: "Leadership",
      context: "Mega Team MU",
    },
    {
      skill: "Video Editing",
      context: "Mega Team MU – CAT Reloaded MU",
    },
  ],
};
