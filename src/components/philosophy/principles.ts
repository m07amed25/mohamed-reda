import { projectLinks } from "../../lib/project-links.ts";

export interface PrincipleLink {
  readonly label: string;
  readonly href: string;
}

export interface Principle {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly link?: PrincipleLink;
}

export const philosophyIntro = {
  headingPrimary: "Built around",
  headingAccent: "the work.",
  lead: "I start with what people are trying to do and where they get stuck. That guides what the interface should make clear, what the software can handle, and where people stay in control.",
} as const;

export const principles: readonly Principle[] = [
  {
    number: "01",
    title: "Put feedback where people already work",
    description:
      "Code Catch posts review findings and suggested fixes directly on the pull request, so teams can discuss and resolve issues without leaving GitHub.",
    link: {
      label: "Code Catch",
      href: projectLinks.codeCatch.live,
    },
  },
  {
    number: "02",
    title: "Build accessibility into the workflow",
    description:
      "Rawad lets teachers attach sign-language videos to individual exam questions, giving students direct access to them as they work through a timed exam.",
    link: {
      label: "Rawad",
      href: projectLinks.rawad.live,
    },
  },
  {
    number: "03",
    title: "Automate the repeatable parts",
    description:
      "Background code reviews and multiple-choice grading belong to software, while essays and engineering decisions stay with people. Clear code boundaries keep the codebase easy to test and maintain.",
  },
];
