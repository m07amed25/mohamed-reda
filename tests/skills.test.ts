import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import {
  getAllSkillNames,
  getAllSkills,
  skillGroups,
  skillsIntro,
} from "../src/data/skills.ts";
import { projectLinks } from "../src/lib/project-links.ts";

const techSkillsSource = readFileSync(
  new URL("../src/components/skills/TechSkills.tsx", import.meta.url),
  "utf8",
);
const skillIconsSource = readFileSync(
  new URL("../src/components/skills/skill-icons.tsx", import.meta.url),
  "utf8",
);
const indexSource = readFileSync(
  new URL("../src/pages/Index.tsx", import.meta.url),
  "utf8",
);
const navbarSource = readFileSync(
  new URL("../src/components/Navbar.tsx", import.meta.url),
  "utf8",
);
const footerSource = readFileSync(
  new URL("../src/components/ui/footer.tsx", import.meta.url),
  "utf8",
);

function parseNamedImports(source: string, moduleSpecifier: string): string[] {
  const escaped = moduleSpecifier.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(
    `import\\s*\\{([^}]*)\\}\\s*from\\s*["']${escaped}["']`,
  );
  const match = source.match(pattern);
  assert.ok(match, `Expected import block from ${moduleSpecifier}`);
  return match[1]
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}

test("skillsIntro uses clean editorial heading and lead without eyebrows or em-dashes", () => {
  assert.equal("eyebrow" in skillsIntro, false);
  assert.equal(skillsIntro.headingPrimary, "Core");
  assert.equal(skillsIntro.headingAccent, "stack.");
  assert.ok(skillsIntro.lead.length >= 40 && skillsIntro.lead.length <= 120);
  assert.doesNotMatch(skillsIntro.lead, /—/);
});

test("skillGroups defines 4 clean functional groups with a curated, non-duplicated core stack", () => {
  assert.equal(skillGroups.length, 4);
  assert.deepEqual(
    skillGroups.map((group) => group.id),
    ["languages", "frontend", "backend", "delivery-ai"],
  );
  assert.deepEqual(
    skillGroups.map((group) => group.label),
    ["Languages", "Frontend & UI", "Backend & Data", "Delivery & AI"],
  );

  const allSkills = getAllSkills();
  const allNames = getAllSkillNames();
  assert.ok(
    allSkills.length >= 16 && allSkills.length <= 24,
    `Expected curated 16-24 skills, got ${allSkills.length}`,
  );
  assert.equal(
    new Set(allSkills.map((s) => s.id)).size,
    allSkills.length,
    "Every listed skill must have a unique id",
  );
  assert.equal(
    new Set(allNames).size,
    allNames.length,
    "Every listed skill must have a unique name",
  );

  // Verify shipped SelectedWork core tools are covered (including UploadThing)
  for (const required of [
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "PostgreSQL",
    "Prisma",
    "tRPC",
    "Better Auth",
    "UploadThing",
    "Inngest",
    "Groq",
  ]) {
    assert.ok(
      allNames.includes(required),
      `Expected core stack to include ${required}`,
    );
  }

  for (const group of skillGroups) {
    assert.ok(
      group.items.length >= 4 && group.items.length <= 6,
      `Expected 4-6 items in ${group.id}, got ${group.items.length}`,
    );
    assert.ok(
      group.summary.length >= 40 && group.summary.length <= 160,
      `Unexpected summary length (${group.summary.length}) in ${group.id}`,
    );
    assert.doesNotMatch(group.summary, /—|\bAI-Native\b|\bseamlessly\b/i);
  }

  const serialized = JSON.stringify({ skillsIntro, skillGroups });
  assert.doesNotMatch(serialized, /\blorem\b|\bipsum\b|\bTODO\b|\bTBD\b/i);
});

test("every curated skill maps to a verified monochrome SVG logo export", async () => {
  const allSkills = getAllSkills();
  for (const skill of allSkills) {
    const escapedKey = skill.id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    assert.match(
      skillIconsSource,
      new RegExp(`(?:["']${escapedKey}["']|\\b${escapedKey})\\s*:`),
      `Missing skillIconMap entry for ${skill.id}`,
    );
  }

  const [siMod, fa6Mod, lucideMod] = await Promise.all([
    import("react-icons/si"),
    import("react-icons/fa6"),
    import("lucide-react"),
  ]);

  for (const sym of parseNamedImports(skillIconsSource, "react-icons/si")) {
    assert.equal(
      typeof (siMod as Record<string, unknown>)[sym],
      "function",
      `react-icons/si missing export: ${sym}`,
    );
  }
  for (const sym of parseNamedImports(skillIconsSource, "react-icons/fa6")) {
    assert.equal(
      typeof (fa6Mod as Record<string, unknown>)[sym],
      "function",
      `react-icons/fa6 missing export: ${sym}`,
    );
  }
  for (const sym of parseNamedImports(skillIconsSource, "lucide-react")) {
    assert.ok(
      sym in lucideMod,
      `lucide-react missing export: ${sym}`,
    );
  }

  assert.match(skillIconsSource, /aria-hidden="true"/);
  assert.match(skillIconsSource, /focusable="false"/);
  assert.doesNotMatch(skillIconsSource, /dangerouslySetInnerHTML|<img\b/);
});

test("skill proof links use unique, verified HTTPS destinations with descriptive labels", () => {
  const proofLinks = skillGroups.flatMap((group) => group.proof ?? []);
  assert.deepEqual(
    proofLinks.map((link) => link.href),
    [
      projectLinks.rawad.live,
      projectLinks.codeCatch.live,
      projectLinks.codeCatch.source,
    ],
  );
  assert.equal(
    new Set(proofLinks.map((link) => link.href)).size,
    proofLinks.length,
    "Proof links should not repeat identical destinations",
  );

  for (const link of proofLinks) {
    const parsed = new URL(link.href);
    assert.equal(parsed.protocol, "https:");
    assert.ok(link.label.trim().length >= 8);
  }
});

test("TechSkills enforces minimal editorial layout, monochrome logos, typography floor, and accessibility", () => {
  // Semantic section, editorial grid & stacking
  assert.match(techSkillsSource, /id="skills"/);
  assert.match(techSkillsSource, /aria-labelledby="skills-heading"/);
  assert.match(techSkillsSource, /id="skills-heading"/);
  assert.match(techSkillsSource, /tabIndex=\{-1\}/);
  assert.match(techSkillsSource, /relative z-20/);
  assert.match(techSkillsSource, /bg-\[#090e0c\]/);
  assert.match(techSkillsSource, /lg:grid-cols-\[minmax\(0,2fr\)_minmax\(0,3fr\)\]/);
  assert.match(techSkillsSource, /divide-y divide-white\/15 border-y border-white\/15/);
  assert.match(techSkillsSource, /window\.location\.hash === "#skills"/);
  assert.match(techSkillsSource, /<SkillIcon\b/);

  // Accessibility, typography floor & motion safety
  assert.match(techSkillsSource, /role="list"/);
  assert.match(techSkillsSource, /min-h-11/);
  assert.match(techSkillsSource, /focus-visible:/);
  assert.match(techSkillsSource, /motion-safe:/);
  assert.match(techSkillsSource, /text-balance/);
  assert.match(techSkillsSource, /text-pretty/);
  assert.match(techSkillsSource, /rel=\{link\.external \? "noopener noreferrer" : undefined\}/);
  assert.doesNotMatch(
    techSkillsSource,
    /text-\[10px\]|text-\[11px\]/,
    "Must not use sub-12px micro-typography",
  );

  // Removed bloat: no tabs, badges, pillar cards, stat strip, CSS glows, or obsolete brand-icons file
  assert.doesNotMatch(techSkillsSource, /from "@\/components\/ui\/tabs"/);
  assert.doesNotMatch(techSkillsSource, /from "@\/components\/ui\/badge"/);
  assert.doesNotMatch(techSkillsSource, /skill-tile|skill-pillar-card|tech-skills\.css/);
  assert.doesNotMatch(techSkillsSource, /<dl\b/);
  assert.doesNotMatch(techSkillsSource, /tabIndex=\{0\}/);
  assert.doesNotMatch(techSkillsSource, /dangerouslySetInnerHTML|<img\b/);

  assert.equal(
    existsSync(new URL("../src/components/skills/brand-icons.tsx", import.meta.url)),
    false,
  );
  assert.equal(
    existsSync(new URL("../src/components/skills/tech-skills.css", import.meta.url)),
    false,
  );
});

test("Homepage, Navbar, and Footer preserve #skills ordering and navigation", () => {
  const aboutIdx = indexSource.indexOf("<About />");
  const skillsIdx = indexSource.indexOf("<TechSkills />");
  const workIdx = indexSource.indexOf("<SelectedWork />");
  assert.ok(aboutIdx !== -1 && skillsIdx !== -1 && workIdx !== -1);
  assert.ok(
    aboutIdx < skillsIdx && skillsIdx < workIdx,
    "TechSkills must stay mounted between About and SelectedWork",
  );

  assert.match(
    navbarSource,
    /\{\s*label:\s*"Skills",\s*href:\s*"#skills",\s*number:\s*"02"\s*\}/,
  );

  const footerAboutIdx = footerSource.indexOf('{ label: "About", href: "#about" }');
  const footerSkillsIdx = footerSource.indexOf('{ label: "Skills", href: "#skills" }');
  const footerWorkIdx = footerSource.indexOf('{ label: "Work", href: "#work" }');
  assert.ok(footerAboutIdx !== -1 && footerSkillsIdx !== -1 && footerWorkIdx !== -1);
  assert.ok(footerAboutIdx < footerSkillsIdx && footerSkillsIdx < footerWorkIdx);
});
