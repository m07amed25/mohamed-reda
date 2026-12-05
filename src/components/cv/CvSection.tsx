import { useLayoutEffect, useRef } from "react";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  Download,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cvData, type CvContactLink } from "@/data/cv";

function ContactIcon({ kind }: { kind: CvContactLink["kind"] }) {
  switch (kind) {
    case "email":
      return <Mail aria-hidden="true" className="size-4 shrink-0 text-green-200" />;
    case "phone":
      return <Phone aria-hidden="true" className="size-4 shrink-0 text-green-200" />;
    case "linkedin":
      return <FaLinkedin aria-hidden="true" className="size-4 shrink-0 text-green-200" />;
    case "github":
      return <FaGithub aria-hidden="true" className="size-4 shrink-0 text-green-200" />;
  }
}

export default function CvSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (window.location.hash === "#cv") {
      sectionRef.current?.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  const {
    profile,
    experience,
    education,
    technicalSkills,
    projects,
    activities,
    personalSkills,
  } = cvData;

  const groupedDomains = technicalSkills.filter((domain) => domain.subgroups);
  const compactDomains = technicalSkills.filter((domain) => !domain.subgroups);

  return (
    <section
      ref={sectionRef}
      id="cv"
      aria-labelledby="cv-heading"
      tabIndex={-1}
      className="dark relative z-20 border-t border-white/15 bg-[#090e0c] px-6 py-24 font-sans text-stone-100 selection:bg-green-200 selection:text-stone-950 focus:outline-none md:px-10 md:py-32"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
        <div className="flex flex-col gap-8 lg:sticky lg:top-24 lg:self-start">
          <header>
            <h2
              id="cv-heading"
              className="font-sans text-5xl leading-[0.98] font-bold tracking-[-0.04em] text-balance sm:text-6xl xl:text-7xl"
            >
              Curriculum{" "}
              <span className="block text-green-200">vitae.</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-pretty text-stone-300">
              Explore my engineering background on-page or download the clean,
              ATS-ready PDF version.
            </p>
          </header>

          <Card className="border-white/12 bg-white/[0.03] py-6 text-stone-100">
            <CardHeader className="gap-2.5">
              <CardTitle>
                <h3 className="font-sans text-2xl font-bold tracking-tight text-stone-50">
                  {profile.fullName}
                </h3>
              </CardTitle>
              <CardAction>
                <Badge variant="accent">ATS PDF</Badge>
              </CardAction>
              <CardDescription className="flex flex-col gap-1.5 text-stone-300">
                <span className="text-sm font-medium text-stone-200">
                  {profile.role}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-stone-400">
                  <MapPin aria-hidden="true" className="size-3.5 text-green-200" />
                  {profile.location}
                </span>
              </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col gap-5">
              <p className="text-sm leading-relaxed text-pretty text-stone-300">
                {profile.summary}
              </p>

              <Separator />

              <ul role="list" className="grid gap-1.5">
                {profile.contacts.map((contact) => (
                  <li key={contact.href}>
                    <a
                      href={contact.href}
                      target={contact.external ? "_blank" : undefined}
                      rel={contact.external ? "noopener noreferrer" : undefined}
                      aria-label={`${contact.label}: ${contact.value}`}
                      className="group flex min-h-11 items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-sm text-stone-200 motion-safe:transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-200"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <ContactIcon kind={contact.kind} />
                        <span className="truncate">{contact.value}</span>
                      </span>
                      {contact.external ? (
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-4 shrink-0 text-stone-400 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 group-hover:text-green-200"
                        />
                      ) : null}
                    </a>
                  </li>
                ))}
              </ul>
            </CardContent>

            <CardFooter className="flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="min-h-11 w-full flex-1 rounded-lg bg-green-200 px-4 font-semibold text-stone-950 hover:bg-green-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-200"
              >
                <a
                  href={profile.pdfPath}
                  download={profile.pdfDownloadName}
                >
                  <Download aria-hidden="true" className="size-4" />
                  Download CV
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="min-h-11 w-full flex-1 rounded-lg border-white/20 bg-white/[0.03] px-4 font-medium text-stone-100 hover:border-green-200/50 hover:bg-white/[0.08] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-200"
              >
                <a
                  href={profile.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink aria-hidden="true" className="size-4" />
                  Open PDF
                </a>
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="min-w-0">
          <Tabs defaultValue="experience" className="w-full">
            <TabsList aria-label="Curriculum vitae sections">
              <TabsTrigger value="experience">
                <Briefcase aria-hidden="true" />
                <span>Experience &amp; Education</span>
              </TabsTrigger>
              <TabsTrigger value="skills">
                <Code2 aria-hidden="true" />
                <span>Technical Skills</span>
              </TabsTrigger>
              <TabsTrigger value="projects">
                <FolderGit2 aria-hidden="true" />
                <span>Projects &amp; Activities</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="experience" className="flex flex-col gap-6">
              {experience.map((item) => (
                <Card
                  key={`${item.company}-${item.period}`}
                  className="border-white/12 bg-white/[0.03] text-stone-100"
                >
                  <CardHeader>
                    <CardTitle>
                      <h3 className="flex items-center gap-2 font-sans text-xl font-semibold text-stone-50">
                        <Briefcase
                          aria-hidden="true"
                          className="size-4 shrink-0 text-green-200"
                        />
                        {item.company}
                      </h3>
                    </CardTitle>
                    <CardAction>
                      <Badge variant="accent" className="tabular-nums">
                        {item.period}
                      </Badge>
                    </CardAction>
                    <CardDescription className="text-stone-300">
                      {item.role}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="flex flex-col gap-5">
                    <div>
                      <h4 className="mb-2.5 font-sans text-xs font-semibold tracking-wider text-stone-400 uppercase">
                        Core Stack
                      </h4>
                      <ul role="list" className="flex flex-wrap gap-2">
                        {item.skills.map((skill) => (
                          <li key={skill}>
                            <Badge variant="secondary">{skill}</Badge>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Separator />

                    <div>
                      <h4 className="mb-3 font-sans text-xs font-semibold tracking-wider text-stone-400 uppercase">
                        Key Contributions &amp; What I Learnt
                      </h4>
                      <ul role="list" className="flex flex-col gap-3">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-3 text-sm leading-relaxed text-pretty text-stone-200"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 size-1.5 shrink-0 rounded-full bg-green-200"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {education.map((item) => (
                <Card
                  key={`${item.institution}-${item.period}`}
                  className="border-white/12 bg-white/[0.03] text-stone-100"
                >
                  <CardHeader>
                    <CardTitle>
                      <h3 className="flex items-center gap-2 font-sans text-xl font-semibold text-stone-50">
                        <GraduationCap
                          aria-hidden="true"
                          className="size-4 shrink-0 text-green-200"
                        />
                        {item.degree}
                      </h3>
                    </CardTitle>
                    <CardAction className="flex flex-wrap justify-end gap-2">
                      <Badge variant="accent" className="tabular-nums">
                        {item.period}
                      </Badge>
                      <Badge variant="outline">Grade: {item.grade}</Badge>
                    </CardAction>
                    <CardDescription className="text-stone-300">
                      {item.institution}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <ul role="list" className="flex flex-col gap-3">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-3 text-sm leading-relaxed text-pretty text-stone-200"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-green-200"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="skills" className="flex flex-col gap-6">
              {groupedDomains.map((domain) => (
                <Card
                  key={domain.title}
                  className="border-white/12 bg-white/[0.03] text-stone-100"
                >
                  <CardHeader>
                    <CardTitle>
                      <h3 className="font-sans text-xl font-semibold text-stone-50">
                        {domain.title}
                      </h3>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-5">
                    {domain.subgroups?.map((subgroup, index) => (
                      <div key={subgroup.label} className="flex flex-col gap-2.5">
                        {index > 0 ? <Separator className="mb-2" /> : null}
                        <h4 className="font-sans text-xs font-semibold tracking-wider text-green-200 uppercase">
                          {subgroup.label}
                        </h4>
                        <ul role="list" className="flex flex-wrap gap-2">
                          {subgroup.items.map((skill) => (
                            <li key={skill}>
                              <Badge variant="secondary">{skill}</Badge>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}

              <div className="grid gap-6 sm:grid-cols-2">
                {compactDomains.map((domain) => (
                  <Card
                    key={domain.title}
                    className="border-white/12 bg-white/[0.03] text-stone-100"
                  >
                    <CardHeader>
                      <CardTitle>
                        <h3 className="font-sans text-lg font-semibold text-stone-50">
                          {domain.title}
                        </h3>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {domain.items ? (
                        <ul role="list" className="flex flex-wrap gap-2">
                          {domain.items.map((skill) => (
                            <li key={skill}>
                              <Badge variant="secondary">{skill}</Badge>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      {domain.description ? (
                        <p className="text-sm leading-relaxed text-pretty text-stone-300">
                          {domain.description}
                        </p>
                      ) : null}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="projects" className="flex flex-col gap-6">
              {projects.map((project) => (
                <Card
                  key={project.name}
                  className="border-white/12 bg-white/[0.03] text-stone-100"
                >
                  <CardHeader>
                    <CardTitle>
                      <h3 className="font-sans text-xl font-semibold text-stone-50">
                        {project.name}
                      </h3>
                    </CardTitle>
                    {project.subtitle ? (
                      <CardDescription className="text-stone-300">
                        {project.subtitle}
                      </CardDescription>
                    ) : null}
                  </CardHeader>

                  <CardContent>
                    <ul role="list" className="flex flex-col gap-3">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm leading-relaxed text-pretty text-stone-200"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-green-200"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>

                  <CardFooter className="flex flex-wrap gap-3 border-t border-white/10 pt-5">
                    <Button
                      asChild
                      size="sm"
                      className="min-h-11 rounded-lg bg-green-200 px-4 font-semibold text-stone-950 hover:bg-green-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-200"
                    >
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.name} live preview`}
                      >
                        <ExternalLink aria-hidden="true" className="size-4" />
                        Live Preview
                      </a>
                    </Button>

                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="min-h-11 rounded-lg border-white/20 bg-white/[0.03] px-4 font-medium text-stone-100 hover:border-green-200/50 hover:bg-white/[0.08] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-200"
                    >
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.name} source code on GitHub`}
                      >
                        <FaGithub aria-hidden="true" className="size-4" />
                        GitHub
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              ))}

              <div className="grid gap-6 sm:grid-cols-2">
                <Card className="border-white/12 bg-white/[0.03] text-stone-100">
                  <CardHeader>
                    <CardTitle>
                      <h3 className="flex items-center gap-2 font-sans text-lg font-semibold text-stone-50">
                        <Users
                          aria-hidden="true"
                          className="size-4 shrink-0 text-green-200"
                        />
                        Extracurricular Activities
                      </h3>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul role="list" className="flex flex-col gap-4">
                      {activities.map((activity, index) => (
                        <li key={activity.organization} className="flex flex-col gap-1.5">
                          {index > 0 ? <Separator className="mb-2" /> : null}
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="font-medium text-stone-100">
                              {activity.organization}
                            </span>
                            <Badge variant="accent" className="tabular-nums">
                              {activity.period}
                            </Badge>
                          </div>
                          <span className="text-xs text-stone-400">
                            {activity.role}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-white/12 bg-white/[0.03] text-stone-100">
                  <CardHeader>
                    <CardTitle>
                      <h3 className="flex items-center gap-2 font-sans text-lg font-semibold text-stone-50">
                        <Award
                          aria-hidden="true"
                          className="size-4 shrink-0 text-green-200"
                        />
                        Personal Skills
                      </h3>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul role="list" className="flex flex-col gap-3">
                      {personalSkills.map((item) => (
                        <li
                          key={item.skill}
                          className="flex flex-wrap items-center justify-between gap-2 text-sm"
                        >
                          <span className="font-medium text-stone-100">
                            {item.skill}
                          </span>
                          <Badge variant="outline" className="text-stone-300">
                            {item.context}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
