import assert from "node:assert/strict";
import test from "node:test";
import { scrollToHashTarget, shouldPreventLenisScroll } from "../src/lib/scroll.ts";

test("shouldPreventLenisScroll returns true only for overflowing textareas", () => {
  assert.equal(
    shouldPreventLenisScroll({ tagName: "TEXTAREA", scrollHeight: 240, clientHeight: 96 }),
    true,
  );
  assert.equal(
    shouldPreventLenisScroll({ tagName: "TEXTAREA", scrollHeight: 96, clientHeight: 96 }),
    false,
  );
  assert.equal(
    shouldPreventLenisScroll({ tagName: "DIV", scrollHeight: 400, clientHeight: 100 }),
    false,
  );
  assert.equal(shouldPreventLenisScroll(null), false);
});

function createHashContext({
  hash = "#contact",
  currentHash = "",
  reducedMotion = false,
  targetFound = true,
  hasTabIndex = true,
} = {}) {
  let prevented = false;
  let resized = 0;
  const scrolledTo: unknown[] = [];
  const pushedHashes: string[] = [];
  const focusCalls: Array<{ preventScroll?: boolean }> = [];

  const target = {
    id: hash.slice(1),
    hasAttribute: (name: string) => name === "tabindex" && hasTabIndex,
    focus: (options?: { preventScroll?: boolean }) => {
      focusCalls.push(options ?? {});
    },
  };

  const event = {
    button: 0,
    metaKey: false,
    ctrlKey: false,
    shiftKey: false,
    altKey: false,
    currentTarget: {
      hash,
      getAttribute: (name: string) => (name === "href" ? hash : null),
    },
    preventDefault: () => {
      prevented = true;
    },
  };

  const lenis = {
    resize: () => {
      resized += 1;
    },
    scrollTo: (destination: unknown) => {
      scrolledTo.push(destination);
    },
  };

  const doc = {
    getElementById: (id: string) => (targetFound && id === hash.slice(1) ? target : null),
  };

  const win = {
    location: { hash: currentHash },
    history: {
      state: { idx: 0 },
      pushState: (_state: unknown, _unused: string, url: string) => {
        pushedHashes.push(url);
      },
    },
    matchMedia: () => ({ matches: reducedMotion }),
  };

  return {
    event,
    lenis,
    doc,
    win,
    target,
    get prevented() {
      return prevented;
    },
    get resized() {
      return resized;
    },
    scrolledTo,
    pushedHashes,
    focusCalls,
  };
}

test("scrollToHashTarget resizes Lenis, focuses #contact, updates hash, and smooth-scrolls", () => {
  const ctx = createHashContext({ hash: "#contact" });

  const handled = scrollToHashTarget(ctx.event, ctx.lenis, ctx.doc, ctx.win);

  assert.equal(handled, true);
  assert.equal(ctx.prevented, true);
  assert.equal(ctx.resized, 1);
  assert.deepEqual(ctx.scrolledTo, ["#contact"]);
  assert.deepEqual(ctx.pushedHashes, ["#contact"]);
  assert.deepEqual(ctx.focusCalls, [{ preventScroll: true }]);
});

test("scrollToHashTarget scrolls to 0 for #top", () => {
  const ctx = createHashContext({ hash: "#top" });

  const handled = scrollToHashTarget(ctx.event, ctx.lenis, ctx.doc, ctx.win);

  assert.equal(handled, true);
  assert.equal(ctx.prevented, true);
  assert.equal(ctx.resized, 1);
  assert.deepEqual(ctx.scrolledTo, [0]);
});

test("scrollToHashTarget leaves modified clicks and reduced-motion navigation to the browser", () => {
  const modified = createHashContext({ hash: "#contact" });
  modified.event.ctrlKey = true;
  assert.equal(scrollToHashTarget(modified.event, modified.lenis, modified.doc, modified.win), false);
  assert.equal(modified.prevented, false);
  assert.deepEqual(modified.scrolledTo, []);

  const reduced = createHashContext({ hash: "#contact", reducedMotion: true });
  assert.equal(scrollToHashTarget(reduced.event, reduced.lenis, reduced.doc, reduced.win), false);
  assert.equal(reduced.prevented, false);
  assert.deepEqual(reduced.scrolledTo, []);
});

test("scrollToHashTarget ignores missing targets and already-matching hashes do not duplicate history", () => {
  const missing = createHashContext({ hash: "#missing", targetFound: false });
  assert.equal(scrollToHashTarget(missing.event, missing.lenis, missing.doc, missing.win), false);
  assert.equal(missing.prevented, false);

  const sameHash = createHashContext({ hash: "#contact", currentHash: "#contact", hasTabIndex: false });
  assert.equal(scrollToHashTarget(sameHash.event, sameHash.lenis, sameHash.doc, sameHash.win), true);
  assert.deepEqual(sameHash.pushedHashes, []);
  assert.deepEqual(sameHash.focusCalls, []);
});
