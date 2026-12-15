type Variant = "highlight" | "underline" | "circle";

const SCRIBBLE: Record<Variant, { viewBox: string; d: string }> = {
  // soft marker stroke behind the words
  highlight: { viewBox: "0 0 100 20", d: "M3 13 C28 10 58 14 97 10" },
  // loose wavy pencil underline
  underline: { viewBox: "0 0 100 14", d: "M2 8 C20 3 34 11 52 7 C70 3 84 11 98 5" },
  // a loop drawn around the words, overshooting where it closes
  circle: { viewBox: "0 0 100 40", d: "M62 4 C90 3 99 14 96 24 C92 36 50 39 22 35 C4 32 0 20 8 12 C18 3 44 1 72 7" },
};

/** One hand-drawn mark around a phrase. Moves as a single unit in text reveals. */
export function Mark({ variant, children }: { variant: Variant; children: string }) {
  const s = SCRIBBLE[variant];
  return (
    <span className={`mark mark--${variant}`} data-reveal-unit="">
      {children}
      <svg className="mark-svg" viewBox={s.viewBox} preserveAspectRatio="none" fill="none" aria-hidden="true" focusable="false">
        <path data-scribble="" pathLength={1} d={s.d} />
      </svg>
    </span>
  );
}

/** Renders `text`, wrapping the first occurrence of `phrase` in a hand-drawn mark. */
export default function Marked({ text, phrase, variant }: { text: string; phrase?: string; variant: Variant }) {
  const i = phrase ? text.indexOf(phrase) : -1;
  if (!phrase || i < 0) return <>{text}</>;
  // Characters touching the phrase with no space (e.g. a trailing comma) stay on
  // its line: they share a no-wrap group with the mark.
  const before = text.slice(0, i);
  const after = text.slice(i + phrase.length);
  const lead = before.match(/\S*$/)![0];
  const trail = after.match(/^\S*/)![0];
  return (
    <>
      {before.slice(0, before.length - lead.length)}
      <span className="whitespace-nowrap">
        {lead}
        <Mark variant={variant}>{phrase}</Mark>
        {trail}
      </span>
      {after.slice(trail.length)}
    </>
  );
}
