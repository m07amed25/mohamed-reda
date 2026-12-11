import { useLayoutEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { ArrowUpRight } from "lucide-react";
import { skillGroups, skillsIntro } from "@/data/skills";
import { scrollToHashTarget } from "@/lib/scroll";
import { SkillIcon } from "./skill-icons";

export default function TechSkills() {
  const sectionRef = useRef<HTMLElement>(null);
  const lenis = useLenis();

  useLayoutEffect(() => {
    if (window.location.hash === "#skills") {
      sectionRef.current?.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-labelledby="skills-heading"
      tabIndex={-1}
      className="relative z-20 border-t border-white/15 bg-[#090e0c] px-6 py-20 font-sans text-stone-100 selection:bg-green-200 selection:text-stone-950 focus:outline-none md:px-10 md:py-28"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20">
        <header className="lg:sticky lg:top-28 lg:self-start">
          <h2
            id="skills-heading"
            className="font-sans text-5xl leading-[0.98] font-bold tracking-[-0.04em] text-balance sm:text-6xl xl:text-7xl"
          >
            {skillsIntro.headingPrimary}{" "}
            <span className="text-green-200">{skillsIntro.headingAccent}</span>
          </h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-pretty text-stone-300 sm:text-lg">
            {skillsIntro.lead}
          </p>
          <a
            href="#work"
            onClick={(event) => scrollToHashTarget(event, lenis)}
            className="group mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-green-200 underline decoration-green-200/40 underline-offset-4 hover:text-white hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-200 motion-safe:transition-colors"
          >
            See selected work
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </a>
        </header>

        <ul
          role="list"
          className="divide-y divide-white/15 border-y border-white/15"
        >
          {skillGroups.map((group) => (
            <li
              key={group.id}
              className="grid gap-3 py-6 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-6 md:py-7"
            >
              <h3 className="pt-1.5 font-sans text-xs leading-none font-semibold tracking-widest text-green-200 uppercase">
                {group.label}
              </h3>

              <div className="min-w-0">
                <ul
                  role="list"
                  aria-label={`${group.label} technologies`}
                  className="flex flex-wrap items-center gap-x-5 gap-y-2.5"
                >
                  {group.items.map((item) => (
                    <li
                      key={item.id}
                      className="inline-flex max-w-full items-center gap-2 text-base leading-snug font-medium tracking-[-0.01em] text-stone-100 sm:text-lg"
                    >
                      <SkillIcon
                        iconKey={item.id}
                        className="size-4 shrink-0 text-stone-400"
                      />
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-3 max-w-prose text-base leading-relaxed text-pretty text-stone-300">
                  {group.summary}
                </p>

                {group.proof && group.proof.length > 0 ? (
                  <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-1">
                    {group.proof.map((link) => (
                      <a
                        key={`${group.id}-${link.label}`}
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        className="group inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-green-200 underline decoration-green-200/40 underline-offset-4 hover:text-white hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-200 motion-safe:transition-colors"
                      >
                        {link.label}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-3.5 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                        />
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
