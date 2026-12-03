import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { philosophyIntro, principles } from "../src/components/philosophy/principles.ts";
import { projectLinks } from "../src/lib/project-links.ts";

const philosophyComponentSource = readFileSync(
  new URL("../src/components/philosophy/Philosophy.tsx", import.meta.url),
  "utf8",
);

test("philosophyIntro exposes the clean minimal heading and lead without slop", () => {
  assert.equal("eyebrow" in philosophyIntro, false);
  assert.equal(philosophyIntro.headingPrimary, "Built around");
  assert.equal(philosophyIntro.headingAccent, "the work.");
  assert.ok(philosophyIntro.lead.length > 40);
  assert.doesNotMatch(philosophyIntro.lead, /—/);
});

test("principles have sequential 01–03 indices and direct, unambiguous copy", () => {
  assert.equal(principles.length, 3);
  assert.deepEqual(
    principles.map((item) => item.number),
    ["01", "02", "03"],
  );
  for (const item of principles) {
    assert.ok(item.title.trim().length > 0);
    assert.ok(item.description.trim().length > 20);
    assert.doesNotMatch(item.title, /—/);
    assert.doesNotMatch(
      item.description,
      /—|\bseamlessly\b|not an afterthought|\bbackground checks\b|\bkeep both\b/i,
    );
  }
});

test("principle project links are valid HTTPS URLs with no duplicate destinations", () => {
  const linked = principles.flatMap((item) => (item.link ? [item.link] : []));
  assert.deepEqual(
    linked.map((link) => link.href),
    [projectLinks.codeCatch.live, projectLinks.rawad.live],
  );
  assert.equal(new Set(linked.map((link) => link.href)).size, linked.length);
  for (const link of linked) {
    const parsed = new URL(link.href);
    assert.equal(parsed.protocol, "https:");
    assert.ok(link.label.trim().length > 0);
  }
  assert.equal(principles[2].link, undefined);
});

test("Philosophy heading preserves word spacing and list preserves VoiceOver semantics", () => {
  assert.match(
    philosophyComponentSource,
    /\{philosophyIntro\.headingPrimary\}\{" "\}/,
  );
  assert.match(philosophyComponentSource, /<ol\s+role="list"/);
});
