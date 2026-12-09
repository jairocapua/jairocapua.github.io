// Ties the chatbot's sources to the page. A chunk's id (chat-chunks.ts) is also
// the DOM id of the row, card or section it was written from, so a citation can
// scroll to that exact element and highlight it.

export function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Chunk id and DOM id of one entry, e.g. ("work", "Sequoya AI") → "work-sequoya-ai". */
export function sourceId(kind: "work" | "project" | "automation" | "hackathon", name: string): string {
  return `${kind}-${slug(name)}`;
}

/** detail: the DOM id about to be shown. Lists that hide rows reveal it. */
export const REVEAL_SOURCE_EVENT = "source:reveal";

/** Also the attribute's keyframes in globals.css. */
const HIGHLIGHT_ANIMATION = "cited-highlight";

function highlight(el: HTMLElement) {
  // Dropping the attribute and reading layout restarts a highlight still playing.
  delete el.dataset.cited;
  void el.offsetWidth;
  el.dataset.cited = "";
  const onEnd = (e: AnimationEvent) => {
    if (e.target !== el || e.animationName !== HIGHLIGHT_ANIMATION) return;
    el.removeEventListener("animationend", onEnd);
    delete el.dataset.cited;
  };
  el.addEventListener("animationend", onEnd);
}

/**
 * Scrolls to what a source was written from and highlights it. Sources without
 * an element of their own (the FAQ) fall back to the section they link to.
 * False when neither is on this page (the 404), so the link should just navigate.
 */
export function showSource(source: { id: string; href: string }): boolean {
  const el =
    document.getElementById(source.id) ?? document.getElementById(source.href.slice(source.href.indexOf("#") + 1));
  if (!el) return false;

  window.dispatchEvent(new CustomEvent(REVEAL_SOURCE_EVENT, { detail: el.id }));
  // Next frame: by then React has rendered any row that was just revealed.
  requestAnimationFrame(() => {
    highlight(el);
    // A real navigation, so Back returns and Tab continues from here.
    if (location.hash !== `#${el.id}`) location.hash = el.id;
    el.scrollIntoView({ block: el.offsetHeight > window.innerHeight * 0.6 ? "start" : "center" });
  });
  return true;
}
