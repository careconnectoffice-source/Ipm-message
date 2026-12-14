/**
 * Plain-JS "SplitText-style" line splitter (no paid GSAP plugin).
 * Wraps each word in a span, groups words by rendered line (offsetTop),
 * then rebuilds the element as one block <span> per line.
 * Returns the line elements so they can be animated.
 */
export function splitLines(el: HTMLElement, text: string): HTMLElement[] {
  el.textContent = "";
  const words = text.split(/\s+/).filter(Boolean);
  const wordEls = words.map((w, i) => {
    const s = document.createElement("span");
    s.textContent = w;
    el.appendChild(s);
    if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
    return s;
  });

  // Group words that share the same vertical position into one line.
  const lines: string[][] = [];
  let lastTop: number | null = null;
  wordEls.forEach((s, i) => {
    const top = s.offsetTop;
    if (lastTop === null || Math.abs(top - lastTop) > 4) {
      lines.push([]);
      lastTop = top;
    }
    lines[lines.length - 1].push(words[i]);
  });

  el.textContent = "";
  return lines.map((l) => {
    const line = document.createElement("span");
    line.style.display = "block";
    line.textContent = l.join(" ");
    el.appendChild(line);
    return line;
  });
}
