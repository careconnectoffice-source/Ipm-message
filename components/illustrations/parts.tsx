/**
 * Doodle building blocks. Convention used by lib/useSketch:
 *   .i  = ink outline (draws itself)      .f = pencil shading (fades in)
 *   [data-idle] groups get a gentle loop (float | sway | steam | twinkle | drift)
 */
import type { Hue } from "./palette";

const fillOf = (h: Hue) => (h === "paper" ? "#fff" : `url(#hatch-${h})`);

/** A shape: pencil shading (nudged off the line, like real colouring) + ink outline. */
export function Shape({ d, fill, ink = true, stroke, sw }: { d: string; fill?: Hue; ink?: boolean; stroke?: string; sw?: number }) {
  return (
    <>
      {fill && (
        <path
          className={fill === "paper" ? "f f-paper" : "f"}
          d={d}
          fill={fillOf(fill)}
          transform={fill === "paper" ? undefined : "translate(1.8 1.4)"}
        />
      )}
      {ink && <path className="i" d={d} stroke={stroke} strokeWidth={sw} />}
    </>
  );
}

export const Ink = ({ d, stroke, sw }: { d: string; stroke?: string; sw?: number }) => (
  <path className="i" d={d} stroke={stroke} strokeWidth={sw} />
);

/** Circle as a path (so it draws from a natural starting point). */
export const circle = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;

/** Simple calm figure body: rounded shoulders widening to the base. */
export const body = (cx: number, top: number, bottom: number, w: number) =>
  `M${cx - w / 2} ${bottom} C${cx - w / 2 + 2} ${top + 16} ${cx - w / 2 + 4} ${top + 1} ${cx} ${top} ` +
  `C${cx + w / 2 - 4} ${top + 1} ${cx + w / 2 - 2} ${top + 16} ${cx + w / 2} ${bottom} Z`;

export function Person({ cx, top, bottom, w, hue, headR = 10, headDx = 0 }: {
  cx: number; top: number; bottom: number; w: number; hue: Hue; headR?: number; headDx?: number;
}) {
  return (
    <>
      <Shape d={body(cx, top, bottom, w)} fill={hue} />
      <Shape d={circle(cx + headDx, top - headR - 1, headR)} fill="paper" />
    </>
  );
}

const SPARKLE = "M0 -10 C1 -3 3 -1 10 0 C3 1 1 3 0 10 C-1 3 -3 1 -10 0 C-3 -1 -1 -3 0 -10Z";
export const Sparkle = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g data-idle="twinkle">
      <Shape d={SPARKLE} fill="yellow" />
    </g>
  </g>
);

const HEART = "M0 7 C-6 3 -10 -1 -10 -4.5 C-10 -8 -7 -10 -4.5 -10 C-2.5 -10 -0.8 -8.8 0 -7 C0.8 -8.8 2.5 -10 4.5 -10 C7 -10 10 -8 10 -4.5 C10 -1 6 3 0 7Z";
export const Heart = ({ x, y, s = 1, hue = "coral", idle = "float" }: { x: number; y: number; s?: number; hue?: Hue; idle?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g data-idle={idle}>
      <Shape d={HEART} fill={hue} />
    </g>
  </g>
);

const LEAF = "M0 0 C-6 -6 -6.5 -16 0 -22 C6.5 -16 6 -6 0 0Z";
export const Leaf = ({ x, y, rot = 0, s = 1, hue = "sage" }: { x: number; y: number; rot?: number; s?: number; hue?: Hue }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <Shape d={LEAF} fill={hue} />
    <Ink d="M0 -1 L0 -17" sw={1.4} />
  </g>
);

const CLOUD = "M4 18 C-4 18 -5 7 3 6 C3 -2 14 -5 18 1 C21 -6 33 -5 34 4 C41 4 42 17 35 18 Z";
export const Cloud = ({ x, y, s = 1, hue = "paper" }: { x: number; y: number; s?: number; hue?: Hue }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g data-idle="drift">
      <Shape d={CLOUD} fill={hue} />
    </g>
  </g>
);

export const Bird = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g data-idle="float">
      <Ink d="M-9 0 C-6 -5 -2 -5 0 0 C2 -5 6 -5 9 0" sw={1.8} />
    </g>
  </g>
);

/** Wavy ground line with a few grass ticks. */
export const Ground = ({ y, from = 18, to = 302 }: { y: number; from?: number; to?: number }) => {
  const w = to - from;
  return (
    <>
      <Ink d={`M${from} ${y} C${from + w * 0.2} ${y - 4} ${from + w * 0.35} ${y + 3} ${from + w * 0.5} ${y} C${from + w * 0.65} ${y - 3} ${from + w * 0.8} ${y + 4} ${to} ${y - 1}`} />
      <Ink d={`M${from + w * 0.12} ${y} l-3 -6 M${from + w * 0.14} ${y} l2 -7 M${from + w * 0.86} ${y - 1} l-2 -7 M${from + w * 0.88} ${y - 1} l3 -6`} sw={1.5} />
    </>
  );
};

/** A small flower on a stem: five petals around a centre. */
export const Flower = ({ x, y, h = 26, petal = "rose", s = 1 }: { x: number; y: number; h?: number; petal?: Hue; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g data-idle="sway" data-origin="50% 100%">
      <Ink d={`M0 0 C-1 ${-h * 0.4} 1 ${-h * 0.7} 0 ${-h}`} sw={1.6} />
      <Leaf x={0} y={-h * 0.35} rot={-60} s={0.45} />
      {[0, 72, 144, 216, 288].map((a) => {
        const r = (a * Math.PI) / 180;
        return <Shape key={a} d={circle(Math.sin(r) * 5, -h - Math.cos(r) * 5, 3.6)} fill={petal} sw={1.3} />;
      })}
      <Shape d={circle(0, -h, 2.6)} fill="yellow" sw={1.2} />
    </g>
  </g>
);
