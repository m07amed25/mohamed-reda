import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  getFeaturedSkills,
  getSkillsByCategory,
  skillCategories,
  skillFilterTabs,
  techSkills,
} from "../src/data/skills.ts";

const techSkillsSource = readFileSync(
  new URL("../src/components/skills/TechSkills.tsx", import.meta.url),
  "utf8",
);
const skillIconsSource = readFileSync(
  new URL("../src/components/skills/skill-icons.tsx", import.meta.url),
  "utf8",
);
const brandIconsSource = readFileSync(
  new URL("../src/components/skills/brand-icons.tsx", import.meta.url),
  "utf8",
);
const techSkillsCssSource = readFileSync(
  new URL("../src/components/skills/tech-skills.css", import.meta.url),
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

const HEX_COLOR_RE = /^#[0-9A-Fa-f]{6}$/;

function linearizeChannel(channel8Bit: number): number {
  const srgb = channel8Bit / 255;
  return srgb <= 0.03928 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(hex: string): number {
  const r = Number.parseInt(hex.slice(1, 3), 16);
  const g = Number.parseInt(hex.slice(3, 5), 16);
  const b = Number.parseInt(hex.slice(5, 7), 16);
  return (
    0.2126 * linearizeChannel(r) +
    0.7152 * linearizeChannel(g) +
    0.0722 * linearizeChannel(b)
  );
}

function contrastRatio(hexA: string, hexB: string): number {
  const lumA = relativeLuminance(hexA);
  const lumB = relativeLuminance(hexB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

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

test("skillCategories defines the exact 4 domains with valid constrained metadata", () => {
  assert.equal(skillCategories.length, 4);
  assert.deepEqual(
    skillCategories.map((c) => c.id),
    ["frontend", "backend", "devops", "ai"],
  );
  assert.deepEqual(
    skillCategories.map((c) => c.label),
    ["Frontend", "Backend", "CI/CD & DevOps", "AI & Agents"],
  );

  for (const category of skillCategories) {
    assert.ok(
      category.label.length >= 2 && category.label.length <= 24,
      `Invalid category label length: ${category.label}`,
    );
    assert.ok(
      category.shortLabel.length >= 2 && category.shortLabel.length <= 14,
      `Invalid category shortLabel length: ${category.shortLabel}`,
    );
    assert.ok(
      category.eyebrow.length >= 2 && category.eyebrow.length <= 32,
      `Invalid category eyebrow length: ${category.eyebrow}`,
    );
    assert.ok(
      category.summary.length >= 40 && category.summary.length <= 180,
      `Invalid category summary length (${category.summary.length}): ${category.id}`,
    );
    assert.match(category.accentColor, HEX_COLOR_RE);
  }
});

test("techSkills contains all 71 unique technologies across exact category counts and filter helpers", () => {
  assert.equal(techSkills.length, 71);

  const frontend = getSkillsByCategory("frontend");
  const backend = getSkillsByCategory("backend");
  const devops = getSkillsByCategory("devops");
  const ai = getSkillsByCategory("ai");

  assert.equal(frontend.length, 22);
  assert.equal(backend.length, 20);
  assert.equal(devops.length, 14);
  assert.equal(ai.length, 15);
  assert.equal(getSkillsByCategory("all").length, 71);

  assert.ok(frontend.every((s) => s.category === "frontend"));
  assert.ok(backend.every((s) => s.category === "backend"));
  assert.ok(devops.every((s) => s.category === "devops"));
  assert.ok(ai.every((s) => s.category === "ai"));

  assert.deepEqual(
    skillFilterTabs.map((t) => ({ id: t.id, label: t.label, count: t.count })),
    [
      { id: "all", label: "All", count: 71 },
      { id: "frontend", label: "Frontend", count: 22 },
      { id: "backend", label: "Backend", count: 20 },
      { id: "devops", label: "CI/CD & DevOps", count: 14 },
      { id: "ai", label: "AI & Agents", count: 15 },
    ],
  );

  const uniqueIds = new Set(techSkills.map((s) => s.id));
  const uniqueNames = new Set(techSkills.map((s) => s.name));
  assert.equal(uniqueIds.size, 71, "Every skill must have a unique id");
  assert.equal(uniqueNames.size, 71, "Every skill must have a unique name");

  for (const skill of techSkills) {
    assert.equal(skill.iconKey, skill.id);
    assert.ok(
      skill.name.length >= 2 && skill.name.length <= 36,
      `Invalid name length: ${skill.name}`,
    );
    assert.ok(
      skill.roleTag.length >= 3 && skill.roleTag.length <= 24,
      `Invalid roleTag length: ${skill.roleTag}`,
    );
    assert.match(skill.brandColor, HEX_COLOR_RE);
  }

  // Featured count constraints (4-6 per category, 20-24 total)
  const totalFeatured = getFeaturedSkills("all");
  assert.ok(
    totalFeatured.length >= 20 && totalFeatured.length <= 24,
    `Expected 20-24 featured skills, got ${totalFeatured.length}`,
  );
  for (const category of skillCategories) {
    const featuredInCategory = getFeaturedSkills(category.id);
    assert.ok(
      featuredInCategory.length >= 4 && featuredInCategory.length <= 6,
      `Expected 4-6 featured skills in ${category.id}, got ${featuredInCategory.length}`,
    );
  }

  // Key required technologies including AI & Agents
  assert.deepEqual(
    ai.map((s) => s.name),
    [
      "Claude",
      "Claude Code",
      "Anthropic",
      "OpenAI / ChatGPT",
      "Google Gemini",
      "Model Context Protocol (MCP)",
      "GitHub Copilot",
      "Cursor",
      "Groq",
      "LangChain",
      "Hugging Face",
      "Ollama",
      "n8n",
      "Perplexity",
      "ElevenLabs",
    ],
  );

  const serialized = JSON.stringify({ skillCategories, techSkills });
  assert.doesNotMatch(serialized, /\blorem\b|\bipsum\b|\bTODO\b|\bTBD\b/i);
});

test("every skill iconKey maps to a verified local vector component or react-icons export", async () => {
  // Verify all 71 keys exist in skillIconMap
  for (const skill of techSkills) {
    const escapedKey = skill.iconKey.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const keyPattern = new RegExp(
      `(?:["']${escapedKey}["']|\\b${escapedKey})\\s*:`,
    );
    assert.match(
      skillIconsSource,
      keyPattern,
      `Missing skillIconMap entry for ${skill.iconKey}`,
    );
  }

  // Verify every imported react-icons symbol actually exists at runtime
  const [siMod, fa6Mod, riMod] = await Promise.all([
    import("react-icons/si"),
    import("react-icons/fa6"),
    import("react-icons/ri"),
  ]);

  const siSymbols = parseNamedImports(skillIconsSource, "react-icons/si");
  const fa6Symbols = parseNamedImports(skillIconsSource, "react-icons/fa6");
  const riSymbols = parseNamedImports(skillIconsSource, "react-icons/ri");

  assert.equal(siSymbols.length, 63);
  assert.equal(fa6Symbols.length, 1);
  assert.equal(riSymbols.length, 1);

  for (const sym of siSymbols) {
    assert.equal(
      typeof (siMod as Record<string, unknown>)[sym],
      "function",
      `react-icons/si missing export: ${sym}`,
    );
  }
  for (const sym of fa6Symbols) {
    assert.equal(
      typeof (fa6Mod as Record<string, unknown>)[sym],
      "function",
      `react-icons/fa6 missing export: ${sym}`,
    );
  }
  for (const sym of riSymbols) {
    assert.equal(
      typeof (riMod as Record<string, unknown>)[sym],
      "function",
      `react-icons/ri missing export: ${sym}`,
    );
  }

  // Verify all 6 bespoke inline SVGs exist with viewBox="0 0 24 24"
  const bespokeIcons = [
    "ZustandIcon",
    "NuqsIcon",
    "NextIntlIcon",
    "AuthJsIcon",
    "InngestIcon",
    "GroqIcon",
  ];
  for (const iconName of bespokeIcons) {
    assert.match(
      brandIconsSource,
      new RegExp(`export function ${iconName}\\(`),
      `Missing bespoke icon export: ${iconName}`,
    );
  }
  const viewBoxMatches = brandIconsSource.match(/viewBox="0 0 24 24"/g) ?? [];
  assert.equal(
    viewBoxMatches.length,
    6,
    "All 6 bespoke brand icons must declare viewBox=\"0 0 24 24\"",
  );
});

test("every skill brandColor and category accentColor meets WCAG AA (>= 4.5:1) against dark surfaces", () => {
  const surfaces = ["#090e0c", "#151a18"] as const;

  for (const category of skillCategories) {
    for (const surface of surfaces) {
      const ratio = contrastRatio(category.accentColor, surface);
      assert.ok(
        ratio >= 4.5,
        `Category ${category.id} accentColor ${category.accentColor} failed WCAG AA on ${surface}: ${ratio.toFixed(2)}:1`,
      );
    }
  }

  for (const skill of techSkills) {
    for (const surface of surfaces) {
      const ratio = contrastRatio(skill.brandColor, surface);
      assert.ok(
        ratio >= 4.5,
        `Skill ${skill.id} brandColor ${skill.brandColor} failed WCAG AA on ${surface}: ${ratio.toFixed(2)}:1`,
      );
    }
  }
});

test("TechSkills enforces accessibility, security, stacking, motion safety, and site-wide navigation integration", () => {
  // Semantic section & stacking
  assert.match(techSkillsSource, /id="skills"/);
  assert.match(techSkillsSource, /aria-labelledby="skills-heading"/);
  assert.match(techSkillsSource, /id="skills-heading"/);
  assert.match(techSkillsSource, /tabIndex=\{-1\}/);
  assert.match(techSkillsSource, /relative z-20/);
  assert.match(techSkillsSource, /bg-\[#090e0c\]/);
  assert.match(techSkillsSource, /window\.location\.hash === "#skills"/);

  // Accessibility & UI primitives
  assert.match(techSkillsSource, /from "@\/components\/ui\/tabs"/);
  assert.match(techSkillsSource, /from "@\/components\/ui\/badge"/);
  assert.match(techSkillsSource, /role="list"/);
  assert.match(techSkillsSource, /min-h-11/);
  assert.match(techSkillsSource, /tabular-nums/);
  assert.match(techSkillsSource, /focus-visible:/);
  assert.match(techSkillsSource, /motion-safe:/);
  assert.match(techSkillsSource, /aria-hidden="true"/);
  assert.match(skillIconsSource, /aria-hidden="true"/);
  assert.match(brandIconsSource, /aria-hidden="true"/);

  // Keyboard focus management & screen-reader UX invariants (UX-001, UX-002, UX-003)
  assert.match(
    techSkillsSource,
    /aria-describedby=\{`skills-pillar-summary-\$\{category\.id\}`\}/,
  );
  assert.match(
    techSkillsSource,
    /id=\{`skills-pillar-summary-\$\{category\.id\}`\}/,
  );
  assert.match(techSkillsSource, /\.focus\(\{\s*preventScroll:\s*true\s*\}\)/);
  assert.match(techSkillsSource, /cancelAnimationFrame/);
  assert.doesNotMatch(
    techSkillsSource,
    /tabIndex=\{0\}/,
    "Static non-interactive SkillTile items must not use tabIndex={0}",
  );

  // Scoped CSS glow & reduced motion guard
  assert.match(techSkillsCssSource, /--skill-accent/);
  assert.match(
    techSkillsCssSource,
    /@media \(prefers-reduced-motion: no-preference\)/,
  );

  // Security: zero dangerouslySetInnerHTML & zero external image URLs
  for (const [label, source] of [
    ["TechSkills.tsx", techSkillsSource],
    ["skill-icons.tsx", skillIconsSource],
    ["brand-icons.tsx", brandIconsSource],
  ] as const) {
    assert.doesNotMatch(
      source,
      /dangerouslySetInnerHTML/,
      `${label} must not use dangerouslySetInnerHTML`,
    );
    assert.doesNotMatch(
      source,
      /https?:\/\//,
      `${label} must not reference external URLs`,
    );
    assert.doesNotMatch(
      source,
      /<img\b/,
      `${label} must render bundled vector icons instead of <img>`,
    );
  }

  // Homepage ordering: <About /> < <TechSkills /> < <SelectedWork />
  const aboutIdx = indexSource.indexOf("<About />");
  const skillsIdx = indexSource.indexOf("<TechSkills />");
  const workIdx = indexSource.indexOf("<SelectedWork />");
  assert.ok(aboutIdx !== -1 && skillsIdx !== -1 && workIdx !== -1);
  assert.ok(
    aboutIdx < skillsIdx && skillsIdx < workIdx,
    "TechSkills must be mounted between About and SelectedWork",
  );

  // Navbar sequential numbering 01-06
  assert.match(
    navbarSource,
    /\{\s*label:\s*"About",\s*href:\s*"#about",\s*number:\s*"01"\s*\}/,
  );
  assert.match(
    navbarSource,
    /\{\s*label:\s*"Skills",\s*href:\s*"#skills",\s*number:\s*"02"\s*\}/,
  );
  assert.match(
    navbarSource,
    /\{\s*label:\s*"Work",\s*href:\s*"#work",\s*number:\s*"03"\s*\}/,
  );
  assert.match(
    navbarSource,
    /\{\s*label:\s*"Philosophy",\s*href:\s*"#philosophy",\s*number:\s*"04"\s*\}/,
  );
  assert.match(
    navbarSource,
    /\{\s*label:\s*"CV",\s*href:\s*"#cv",\s*number:\s*"05"\s*\}/,
  );
  assert.match(
    navbarSource,
    /\{\s*label:\s*"Contact",\s*href:\s*"#contact",\s*number:\s*"06"\s*\}/,
  );

  // Footer Explore links include Skills between About and Work
  const footerAboutIdx = footerSource.indexOf('{ label: "About", href: "#about" }');
  const footerSkillsIdx = footerSource.indexOf('{ label: "Skills", href: "#skills" }');
  const footerWorkIdx = footerSource.indexOf('{ label: "Work", href: "#work" }');
  assert.ok(
    footerAboutIdx !== -1 && footerSkillsIdx !== -1 && footerWorkIdx !== -1,
    "Footer must contain About, Skills, and Work page links",
  );
  assert.ok(
    footerAboutIdx < footerSkillsIdx && footerSkillsIdx < footerWorkIdx,
    "Footer Skills link must appear between About and Work",
  );
});
