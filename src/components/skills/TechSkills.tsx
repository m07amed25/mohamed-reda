import {
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  ArrowUpRight,
  GitBranch,
  Layers,
  LayoutGrid,
  Server,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  getFeaturedSkills,
  getSkillsByCategory,
  skillCategories,
  skillFilterTabs,
  techSkills,
  type SkillCategory,
  type SkillCategoryId,
  type SkillFilterId,
  type TechSkill,
} from "@/data/skills";
import { SkillIcon } from "./skill-icons";
import "./tech-skills.css";

function FilterTabIcon({ filterId }: { filterId: SkillFilterId }) {
  switch (filterId) {
    case "all":
      return <Layers aria-hidden="true" className="size-4 shrink-0" />;
    case "frontend":
      return <LayoutGrid aria-hidden="true" className="size-4 shrink-0" />;
    case "backend":
      return <Server aria-hidden="true" className="size-4 shrink-0" />;
    case "devops":
      return <GitBranch aria-hidden="true" className="size-4 shrink-0" />;
    case "ai":
      return <Sparkles aria-hidden="true" className="size-4 shrink-0" />;
  }
}

function SkillTile({ skill }: { skill: TechSkill }) {
  const accentStyle = {
    "--skill-accent": skill.brandColor,
  } as CSSProperties;

  return (
    <li
      style={accentStyle}
      className="skill-tile group flex min-w-0 flex-col justify-between gap-3.5 rounded-xl border p-3.5 sm:p-4"
    >
      <div className="relative z-10 flex items-start justify-between gap-2">
        <span className="skill-tile-emblem flex size-10 shrink-0 items-center justify-center rounded-lg border">
          <SkillIcon iconKey={skill.iconKey} className="size-5 shrink-0" />
        </span>

        {skill.featured ? (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-semibold tracking-wider text-stone-300 uppercase">
            <span
              aria-hidden="true"
              className="skill-tile-core-dot size-1.5 rounded-full"
            />
            Core
          </span>
        ) : null}
      </div>

      <div className="relative z-10 min-w-0">
        <p className="font-sans text-sm leading-snug font-semibold break-words text-stone-100">
          {skill.name}
        </p>
        <p className="mt-0.5 text-xs leading-snug break-words text-stone-400">
          {skill.roleTag}
        </p>
      </div>
    </li>
  );
}

function DomainHeroCard({
  category,
  totalCount,
  featuredSkills,
}: {
  category: SkillCategory;
  totalCount: number;
  featuredSkills: readonly TechSkill[];
}) {
  return (
    <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-5 sm:p-7">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl min-w-0">
          <p
            style={{ color: category.accentColor }}
            className="text-xs font-semibold tracking-widest uppercase"
          >
            {category.eyebrow}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h3 className="font-sans text-2xl font-bold tracking-tight text-stone-50 sm:text-3xl">
              {category.label}
            </h3>
            <Badge variant="accent" className="tabular-nums">
              {totalCount} technologies
            </Badge>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-pretty text-stone-300 sm:text-base">
            {category.summary}
          </p>
        </div>

        <div className="min-w-0 lg:max-w-md">
          <p className="mb-2 text-[11px] font-semibold tracking-widest text-stone-400 uppercase">
            Core Stack
          </p>
          <ul role="list" className="flex flex-wrap gap-2">
            {featuredSkills.map((skill) => (
              <li
                key={skill.id}
                className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1 text-xs font-medium text-stone-100"
              >
                <SkillIcon
                  iconKey={skill.iconKey}
                  className="size-3.5 shrink-0 text-stone-200"
                />
                <span className="truncate">{skill.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function TechSkills() {
  const sectionRef = useRef<HTMLElement>(null);
  const tabTriggerRefs = useRef<
    Partial<Record<SkillFilterId, HTMLButtonElement | null>>
  >({});
  const focusFrameRef = useRef<number | null>(null);
  const [activeFilter, setActiveFilter] = useState<SkillFilterId>("all");

  useLayoutEffect(() => {
    if (window.location.hash === "#skills") {
      sectionRef.current?.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  useEffect(() => {
    return () => {
      if (focusFrameRef.current !== null) {
        cancelAnimationFrame(focusFrameRef.current);
      }
    };
  }, []);

  const handleFilterChange = (value: string) => {
    if (
      value === "all" ||
      value === "frontend" ||
      value === "backend" ||
      value === "devops" ||
      value === "ai"
    ) {
      if (focusFrameRef.current !== null) {
        cancelAnimationFrame(focusFrameRef.current);
        focusFrameRef.current = null;
      }
      setActiveFilter(value);
    }
  };

  const handlePillarSelect = (categoryId: SkillCategoryId) => {
    setActiveFilter(categoryId);
    if (focusFrameRef.current !== null) {
      cancelAnimationFrame(focusFrameRef.current);
    }
    focusFrameRef.current = requestAnimationFrame(() => {
      focusFrameRef.current = null;
      tabTriggerRefs.current[categoryId]?.focus({ preventScroll: true });
    });
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-labelledby="skills-heading"
      tabIndex={-1}
      className="dark relative z-20 border-t border-white/15 bg-[#090e0c] px-6 py-24 font-sans text-stone-100 selection:bg-green-200 selection:text-stone-950 focus:outline-none md:px-10 md:py-32"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 md:gap-12">
        <header className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl min-w-0">
            <p className="text-xs font-semibold tracking-widest text-green-200 uppercase">
              Technical Stack
            </p>
            <h2
              id="skills-heading"
              className="mt-3 font-sans text-5xl leading-[0.98] font-bold tracking-[-0.04em] text-balance sm:text-6xl xl:text-7xl"
            >
              Tech <span className="text-green-200">skills.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty text-stone-300 sm:text-lg">
              The full engineering toolkit I rely on across frontend interfaces,
              backend services, CI/CD delivery, and AI-native agent workflows.
            </p>
          </div>

          <dl className="grid grid-cols-3 divide-x divide-white/12 rounded-2xl border border-white/12 bg-white/[0.03] px-1 py-3.5 sm:px-4 sm:py-4 lg:shrink-0">
            <div className="min-w-0 px-2.5 sm:px-5">
              <dt className="text-[11px] font-medium tracking-wider text-stone-400 uppercase">
                Tools
              </dt>
              <dd className="mt-1 font-sans text-xl font-bold tracking-tight text-stone-50 tabular-nums sm:text-3xl">
                {techSkills.length}
              </dd>
            </div>
            <div className="min-w-0 px-2.5 sm:px-5">
              <dt className="text-[11px] font-medium tracking-wider text-stone-400 uppercase">
                Domains
              </dt>
              <dd className="mt-1 font-sans text-xl font-bold tracking-tight text-stone-50 tabular-nums sm:text-3xl">
                {skillCategories.length}
              </dd>
            </div>
            <div className="min-w-0 px-2.5 sm:px-5">
              <dt className="text-[11px] font-medium tracking-wider text-stone-400 uppercase">
                Workflow
              </dt>
              <dd className="mt-1 font-sans text-base leading-tight font-bold tracking-tight text-green-200 sm:text-2xl">
                AI-Native
              </dd>
            </div>
          </dl>
        </header>

        <Tabs
          value={activeFilter}
          onValueChange={handleFilterChange}
          className="w-full gap-8"
        >
          <TabsList
            aria-label="Filter technical skills by domain"
            className="gap-1.5"
          >
            {skillFilterTabs.map((tab) => (
              <TabsTrigger
                key={tab.id}
                ref={(node) => {
                  tabTriggerRefs.current[tab.id] = node;
                }}
                value={tab.id}
                className="group min-h-11 basis-[8.75rem] sm:basis-[10.5rem]"
              >
                <FilterTabIcon filterId={tab.id} />
                <span>{tab.label}</span>
                <span className="rounded-full bg-white/[0.08] px-2 py-0.5 text-[11px] font-semibold text-stone-200 tabular-nums group-data-[state=active]:bg-green-200/20 group-data-[state=active]:text-green-200">
                  {tab.count}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="all" className="flex flex-col gap-12">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {skillCategories.map((category) => {
                const domainSkills = getSkillsByCategory(category.id);
                const featuredSkills = getFeaturedSkills(category.id);
                const pillarStyle = {
                  "--pillar-accent": category.accentColor,
                } as CSSProperties;

                return (
                  <button
                    key={category.id}
                    type="button"
                    style={pillarStyle}
                    onClick={() => handlePillarSelect(category.id)}
                    aria-label={`Filter skills to ${category.label} (${domainSkills.length} technologies)`}
                    aria-describedby={`skills-pillar-summary-${category.id}`}
                    className="skill-pillar-card group flex min-h-11 cursor-pointer flex-col justify-between gap-5 rounded-2xl border p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-200"
                  >
                    <span className="relative z-10 block min-w-0">
                      <span className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold tracking-widest text-stone-400 uppercase">
                          {category.eyebrow}
                        </span>
                        <Badge variant="secondary" className="tabular-nums">
                          {domainSkills.length}
                        </Badge>
                      </span>
                      <span className="mt-2.5 block font-sans text-xl font-bold tracking-tight text-stone-50">
                        {category.label}
                      </span>
                      <span
                        id={`skills-pillar-summary-${category.id}`}
                        className="mt-2 block text-xs leading-relaxed text-pretty text-stone-300"
                      >
                        {category.summary}
                      </span>
                    </span>

                    <span className="relative z-10 flex w-full items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <span className="flex flex-wrap items-center gap-2.5">
                        {featuredSkills.slice(0, 5).map((skill) => (
                          <SkillIcon
                            key={skill.id}
                            iconKey={skill.iconKey}
                            className="skill-pillar-logo size-4 shrink-0 text-stone-300"
                          />
                        ))}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-stone-400 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 group-hover:text-green-200 group-focus-visible:text-green-200"
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-12">
              {skillCategories.map((category) => {
                const domainSkills = getSkillsByCategory(category.id);

                return (
                  <div
                    key={category.id}
                    className="flex flex-col gap-5"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: category.accentColor }}
                        className="size-2 shrink-0 rounded-full"
                      />
                      <h3 className="font-sans text-xl font-bold tracking-tight text-stone-50 sm:text-2xl">
                        {category.label}
                      </h3>
                      <Badge variant="secondary" className="tabular-nums">
                        {domainSkills.length}
                      </Badge>
                      <span
                        aria-hidden="true"
                        className="hidden h-px flex-1 bg-white/10 sm:block"
                      />
                      <span className="text-xs font-medium tracking-wider text-stone-400 uppercase">
                        {category.eyebrow}
                      </span>
                    </div>

                    <ul
                      role="list"
                      className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
                    >
                      {domainSkills.map((skill) => (
                        <SkillTile key={skill.id} skill={skill} />
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </TabsContent>

          {skillCategories.map((category) => {
            const domainSkills = getSkillsByCategory(category.id);
            const featuredSkills = getFeaturedSkills(category.id);

            return (
              <TabsContent
                key={category.id}
                value={category.id}
                className="flex flex-col gap-6"
              >
                <DomainHeroCard
                  category={category}
                  totalCount={domainSkills.length}
                  featuredSkills={featuredSkills}
                />

                <ul
                  role="list"
                  className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
                >
                  {domainSkills.map((skill) => (
                    <SkillTile key={skill.id} skill={skill} />
                  ))}
                </ul>
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </section>
  );
}
