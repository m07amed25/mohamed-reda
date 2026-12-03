type ScrollableNodeLike = {
  tagName?: string;
  scrollHeight?: number;
  clientHeight?: number;
};

type HashTargetElement = {
  hasAttribute(name: string): boolean;
  focus(options?: { preventScroll?: boolean }): void;
};

type HashClickEvent = {
  button: number;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
  currentTarget: {
    hash: string;
    getAttribute(name: string): string | null;
  };
  preventDefault(): void;
};

type LenisLike = {
  resize(): void;
  scrollTo(target: number | string): void;
};

type DocumentLike = {
  getElementById(id: string): HashTargetElement | null;
};

type WindowLike = {
  location: { hash: string };
  history: {
    state: unknown;
    pushState(data: unknown, unused: string, url?: string | URL | null): void;
  };
  matchMedia(query: string): { matches: boolean };
};

type BrowserGlobals = {
  document?: DocumentLike;
  window?: WindowLike;
};

export function shouldPreventLenisScroll(node: ScrollableNodeLike | null | undefined): boolean {
  if (!node || node.tagName !== "TEXTAREA") return false;
  return (node.scrollHeight ?? 0) > (node.clientHeight ?? 0);
}

export function scrollToHashTarget(
  event: HashClickEvent,
  lenis: LenisLike | null | undefined,
  doc?: DocumentLike,
  win?: WindowLike,
): boolean {
  const globals = globalThis as unknown as BrowserGlobals;
  const resolvedDoc = doc ?? globals.document;
  const resolvedWin = win ?? globals.window;
  if (!lenis || !resolvedDoc || !resolvedWin) return false;
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return false;
  }
  if (resolvedWin.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;

  const href = event.currentTarget.getAttribute("href");
  const { hash } = event.currentTarget;
  if (!href?.startsWith("#") || hash.length < 2) return false;

  const target = resolvedDoc.getElementById(hash.slice(1));
  if (!target) return false;

  event.preventDefault();
  if (resolvedWin.location.hash !== hash) {
    resolvedWin.history.pushState(resolvedWin.history.state, "", hash);
  }
  if (target.hasAttribute("tabindex")) {
    target.focus({ preventScroll: true });
  }
  lenis.resize();
  lenis.scrollTo(hash === "#top" ? 0 : hash);
  return true;
}
