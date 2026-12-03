import { useLayoutEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { philosophyIntro, principles } from "./principles";

export default function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    // The lazy-loaded home page can mount after the browser resolves the fragment.
    if (window.location.hash === "#philosophy") {
      sectionRef.current?.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      aria-labelledby="philosophy-heading"
      tabIndex={-1}
      className="relative z-20 border-t border-white/15 bg-[#090e0c] px-6 py-24 font-sans text-stone-100 selection:bg-green-200 selection:text-stone-950 focus:outline-none md:px-10 md:py-32"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-14 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20">
        <header className="lg:sticky lg:top-28 lg:self-start">
          <h2
            id="philosophy-heading"
            className="font-sans text-5xl leading-[0.98] font-bold tracking-[-0.04em] text-balance sm:text-6xl xl:text-7xl"
          >
            {philosophyIntro.headingPrimary}{" "}
            <span className="block text-green-200">
              {philosophyIntro.headingAccent}
            </span>
          </h2>
          <p className="mt-6 max-w-sm text-base leading-relaxed text-pretty text-stone-300 sm:text-lg">
            {philosophyIntro.lead}
          </p>
        </header>

        <ol role="list" className="divide-y divide-white/15 border-y border-white/15">
          {principles.map(({ number, title, description, link }) => (
            <li
              key={number}
              className="grid gap-3 py-8 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-6 md:py-10"
            >
              <span
                aria-hidden="true"
                className="pt-1 font-sans text-xs font-semibold tracking-wider text-green-200 tabular-nums"
              >
                {number}
              </span>

              <div>
                <h3 className="font-sans text-xl font-semibold tracking-tight text-balance text-stone-100 sm:text-2xl">
                  {title}
                </h3>
                <p className="mt-3 max-w-prose text-base leading-relaxed text-pretty text-stone-300">
                  {description}
                </p>
                {link ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-green-200 underline decoration-green-200/40 underline-offset-4 transition-colors hover:text-white hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-200"
                  >
                    {link.label}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                    />
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
