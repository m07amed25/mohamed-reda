import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import test from "node:test";
import { cvData } from "../src/data/cv.ts";

const cvSectionSource = readFileSync(
  new URL("../src/components/cv/CvSection.tsx", import.meta.url),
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
const pdfUrl = new URL("../public/Mohamed-Reda-Ali-CV.pdf", import.meta.url);

function assertSafeHref(href: string) {
  if (href === "/Mohamed-Reda-Ali-CV.pdf") {
    return;
  }
  const parsed = new URL(href);
  assert.ok(
    parsed.protocol === "https:" ||
      parsed.protocol === "mailto:" ||
      parsed.protocol === "tel:",
    `Unexpected URL protocol in ${href}: ${parsed.protocol}`,
  );
}

test("cvData contains complete, accurate profile and normalized Mansoura location", () => {
  const { profile } = cvData;
  assert.equal(profile.fullName, "Mohamed Reda Ali");
  assert.equal(profile.location, "Dakhlyia – Mansoura");
  assert.doesNotMatch(profile.location, /Masnoura/i);
  assert.equal(profile.pdfPath, "/Mohamed-Reda-Ali-CV.pdf");
  assert.equal(profile.pdfDownloadName, "Mohamed-Reda-Ali-CV.pdf");
  assert.ok(profile.summary.length > 100);
  assert.equal(profile.contacts.length, 4);
  assert.deepEqual(
    profile.contacts.map((c) => c.kind),
    ["email", "phone", "linkedin", "github"],
  );
});

test("cvData contains exact experience, education, skills, projects, activities, and personal skills", () => {
  // Experience
  assert.equal(cvData.experience.length, 1);
  const omnexa = cvData.experience[0];
  assert.equal(omnexa.company, "Omnexa");
  assert.equal(omnexa.period, "Jul 2026 – Oct 2026");
  assert.equal(omnexa.skills.length, 9);
  assert.equal(omnexa.highlights.length, 5);

  // Education
  assert.equal(cvData.education.length, 1);
  const edu = cvData.education[0];
  assert.equal(edu.degree, "Computer Science");
  assert.equal(edu.institution, "Mansoura University");
  assert.equal(edu.period, "Oct 2022 – Jul 2026");
  assert.equal(edu.grade, "Good");
  assert.equal(edu.highlights.length, 4);

  // Technical Skills
  assert.equal(cvData.technicalSkills.length, 4);
  assert.deepEqual(
    cvData.technicalSkills.map((d) => d.title),
    ["Front-End", "Back-End", "Version Control", "Communication"],
  );
  assert.equal(cvData.technicalSkills[0].subgroups?.length, 5);
  assert.equal(cvData.technicalSkills[1].subgroups?.length, 3);
  assert.ok((cvData.technicalSkills[2].items?.length ?? 0) >= 2);
  assert.ok((cvData.technicalSkills[3].description?.length ?? 0) > 20);

  // Projects
  assert.equal(cvData.projects.length, 2);
  assert.equal(cvData.projects[0].name, "DevReview-AI");
  assert.equal(cvData.projects[0].liveUrl, "https://codecatch.dev");
  assert.equal(
    cvData.projects[0].githubUrl,
    "https://github.com/m07amed25/DevReview-AI",
  );
  assert.equal(cvData.projects[0].features.length, 3);

  assert.equal(cvData.projects[1].name, "Rawad - رواد");
  assert.equal(cvData.projects[1].pdfName, "Rawad");
  assert.equal(cvData.projects[1].liveUrl, "https://rawad-mu.vercel.app");
  assert.equal(
    cvData.projects[1].githubUrl,
    "https://github.com/m07amed25/rawad",
  );
  assert.equal(cvData.projects[1].features.length, 5);

  // Extracurricular Activities
  assert.equal(cvData.activities.length, 2);
  assert.deepEqual(
    cvData.activities.map((a) => a.organization),
    ["Mega Team MU", "CAT Reloaded MU"],
  );

  // Personal Skills
  assert.equal(cvData.personalSkills.length, 4);
  assert.deepEqual(
    cvData.personalSkills.map((s) => s.skill),
    ["Communication Skills", "Teamwork", "Leadership", "Video Editing"],
  );
});

test("cvData uses only safe URL schemes and contains no placeholder copy", () => {
  assertSafeHref(cvData.profile.pdfPath);
  for (const contact of cvData.profile.contacts) {
    assertSafeHref(contact.href);
  }
  for (const project of cvData.projects) {
    assertSafeHref(project.liveUrl);
    assertSafeHref(project.githubUrl);
  }
  const serialized = JSON.stringify(cvData);
  assert.doesNotMatch(serialized, /\blorem\b|\bipsum\b|\bTODO\b|\bTBD\b/i);
});

test("CvSection uses shadcn/ui components and enforces accessibility & security invariants", () => {
  assert.match(cvSectionSource, /id="cv"/);
  assert.match(cvSectionSource, /aria-labelledby="cv-heading"/);
  assert.match(cvSectionSource, /tabIndex=\{-1\}/);
  assert.match(cvSectionSource, /download=\{profile\.pdfDownloadName\}/);
  assert.match(cvSectionSource, /rel="noopener noreferrer"/);
  assert.match(cvSectionSource, /role="list"/);
  assert.match(cvSectionSource, /motion-safe:/);
  assert.match(cvSectionSource, /from "@\/components\/ui\/card"/);
  assert.match(cvSectionSource, /from "@\/components\/ui\/tabs"/);
  assert.match(cvSectionSource, /from "@\/components\/ui\/badge"/);
  assert.match(cvSectionSource, /from "@\/components\/ui\/separator"/);
  assert.match(cvSectionSource, /from "@\/components\/ui\/button"/);
});

test("Homepage, Navbar, and Footer integrate the #cv section cleanly", () => {
  const philosophyIdx = indexSource.indexOf("<Philosophy />");
  const cvIdx = indexSource.indexOf("<CvSection />");
  const contactIdx = indexSource.indexOf("<Bookademo3 />");
  assert.ok(philosophyIdx !== -1 && cvIdx !== -1 && contactIdx !== -1);
  assert.ok(
    philosophyIdx < cvIdx && cvIdx < contactIdx,
    "CvSection must be mounted between Philosophy and Bookademo3",
  );

  assert.match(
    navbarSource,
    /\{\s*label:\s*"CV",\s*href:\s*"#cv",\s*number:\s*"04"\s*\}/,
  );
  assert.match(
    navbarSource,
    /\{\s*label:\s*"Contact",\s*href:\s*"#contact",\s*number:\s*"05"\s*\}/,
  );
  assert.match(footerSource, /\{\s*label:\s*"CV",\s*href:\s*"#cv"\s*\}/);
});

test("public/Mohamed-Reda-Ali-CV.pdf is a valid ATS-readable PDF 1.4 with all CV sections", () => {
  assert.ok(existsSync(pdfUrl), "public/Mohamed-Reda-Ali-CV.pdf must exist");
  const stats = statSync(pdfUrl);
  assert.ok(stats.size > 2048, `PDF too small: ${stats.size} bytes`);
  assert.ok(stats.size < 100 * 1024, `PDF too large: ${stats.size} bytes`);

  const raw = readFileSync(pdfUrl).toString("latin1");
  assert.ok(raw.startsWith("%PDF-1.4"), "PDF must start with %PDF-1.4");
  assert.ok(raw.trimEnd().endsWith("%%EOF"), "PDF must end with %%EOF");
  assert.ok(raw.includes("xref\n"), "PDF must contain a valid xref table");
  assert.ok(raw.includes("/Subtype /Link"), "PDF must include clickable links");
  assert.ok(!raw.includes("Masnoura"), "PDF must not contain Masnoura typo");

  const requiredStrings = [
    "Mohamed Reda Ali",
    "Dakhlyia - Mansoura",
    "+201068145227",
    "m07hamedreda25@gmail.com",
    "https://www.linkedin.com/in/mohamed-reda-ali",
    "https://github.com/m07amed25/",
    "SUMMARY",
    "EXPERIENCE",
    "Omnexa",
    "TanStack Query",
    "Next-intl",
    "EDUCATION",
    "Mansoura University",
    "TECHNICAL SKILLS",
    "Shadcn UI",
    "PostgreSQL",
    "PROJECTS",
    "DevReview-AI",
    "https://codecatch.dev",
    "Rawad",
    "https://rawad-mu.vercel.app",
    "EXTRACURRICULAR ACTIVITIES",
    "Mega Team MU",
    "CAT Reloaded MU",
    "PERSONAL SKILLS",
    "Communication Skills",
    "Video Editing",
  ];

  for (const expected of requiredStrings) {
    assert.ok(
      raw.includes(expected),
      `Expected PDF to contain selectable text: ${expected}`,
    );
  }
});
