/**
 * Word splitter for line-by-line reveals (no paid GSAP plugin).
 *
 * - Splits on whitespace only, never inside a word, so Malayalam conjuncts
 *   and vowel signs always stay together.
 * - Walks nested markup (links, <strong>), so rich text keeps its elements.
 * - Elements marked `data-reveal-unit` (e.g. a highlighted phrase with its
 *   scribble) move as one piece.
 * - Each word becomes an inline-block <span class="rw">; the spaces between
 *   stay as text, so lines reflow naturally on resize (no re-split needed).
 * - `revert()` puts React's original text nodes back exactly.
 */
export interface SplitResult { words: HTMLElement[]; revert: () => void }

export function splitWords(root: HTMLElement): SplitResult {
  const words: HTMLElement[] = [];
  const restores: (() => void)[] = [];

  const visit = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent ?? "";
      if (!text.trim()) return;
      const created: Node[] = [];
      const frag = document.createDocumentFragment();
      for (const part of text.split(/(\s+)/)) {
        if (!part) continue;
        let n: Node;
        if (/^\s+$/.test(part)) n = document.createTextNode(part);
        else {
          const s = document.createElement("span");
          s.className = "rw";
          s.textContent = part;
          words.push(s);
          n = s;
        }
        frag.appendChild(n);
        created.push(n);
      }
      node.parentNode!.replaceChild(frag, node);
      restores.push(() => {
        const first = created[0];
        if (!first?.parentNode) return;
        first.parentNode.insertBefore(node, first);
        created.forEach((n) => n.parentNode?.removeChild(n));
      });
      return;
    }
    if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as Element;
      if (el.hasAttribute("data-reveal-unit")) {
        el.classList.add("rw");
        words.push(el as HTMLElement);
        restores.push(() => el.classList.remove("rw"));
        return;
      }
      if (el instanceof SVGElement || el.getAttribute("aria-hidden") === "true") return;
      Array.from(el.childNodes).forEach(visit);
    }
  };

  Array.from(root.childNodes).forEach(visit);
  return { words, revert: () => restores.reverse().forEach((f) => f()) };
}

/** Groups words by the line they currently render on (top edge, 6px tolerance). */
export function groupLines(words: HTMLElement[]): HTMLElement[][] {
  const lines: HTMLElement[][] = [];
  let lastTop: number | null = null;
  for (const w of words) {
    const top = w.getBoundingClientRect().top;
    if (lastTop === null || Math.abs(top - lastTop) > 6) {
      lines.push([]);
      lastTop = top;
    }
    lines[lines.length - 1].push(w);
  }
  return lines;
}
