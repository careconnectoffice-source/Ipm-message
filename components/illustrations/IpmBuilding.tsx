"use client";

import { useRef } from "react";
import { useSketch } from "@/lib/useSketch";
import { useIsoLayoutEffect } from "@/lib/useIsoLayoutEffect";
import { Ground, Ink, Shape } from "./parts";

/** Building-only pencil colours; the hatch below has the same geometry as SketchDefs. */
const TINTS = { ochre: "#ecbd74", peach: "#e39874", stone: "#b9b1a5", glass: "#9cc6cc" } as const;
type Tint = keyof typeof TINTS;
const PIPE = "#cf6557";
const DETAIL = "#8d8178"; // softer pencil for fine detail, so the main outlines stay in charge

/** Coloured-pencil shading only (no outline). */
const Tone = ({ d, tint, o = 1 }: { d: string; tint: Tint; o?: number }) => (
  <path className="f" d={d} fill={`url(#ipm-hatch-${tint})`} fillOpacity={o} transform="translate(1.8 1.4)" />
);

/** A second layer of darker strokes crossing the first: the shaded side of things. */
const Shade = ({ d, o = 0.6 }: { d: string; o?: number }) => (
  <path className="f" d={d} fill="url(#ipm-shade)" fillOpacity={o} />
);

/** Fine pencil detail. */
const Fine = ({ d, sw = 1.1 }: { d: string; sw?: number }) => <Ink d={d} stroke={DETAIL} sw={sw} />;

/**
 * An opaque block: white paper (hides whatever stands behind it), then the
 * coloured-pencil shading nudged off the line, then the ink outline.
 */
function Block({ d, tint, sw }: { d: string; tint?: Tint; sw?: number }) {
  return (
    <>
      <Shape d={d} fill="paper" ink={false} />
      {tint && <Tone d={d} tint={tint} />}
      <Ink d={d} sw={sw} />
    </>
  );
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const n = (v: number) => v.toFixed(1);

/** A face with vertical sides: left/right x, then the y of each corner. */
interface Face { x0: number; x1: number; tl: number; tr: number; bl: number; br: number }
const at = (f: Face, u: number, v: number) =>
  `${n(lerp(f.x0, f.x1, u))} ${n(lerp(lerp(f.tl, f.tr, u), lerp(f.bl, f.br, u), v))}`;
const quad = (f: Face, u0 = 0, u1 = 1, v0 = 0, v1 = 1) =>
  `M${at(f, u0, v0)} L${at(f, u1, v0)} L${at(f, u1, v1)} L${at(f, u0, v1)} Z`;

/** A planter face clad in rounded stones, each a little different, coloured in three tints. */
function StoneFace({ face, cols, rows, shaded = false }: { face: Face; cols: number; rows: number; shaded?: boolean }) {
  const groups: Record<"ochre" | "peach" | "stone", string[]> = { ochre: [], peach: [], stone: [] };
  const w = (face.x1 - face.x0) / cols;
  const h = (face.bl - face.tl) / rows;
  for (let r = 0; r < rows; r++) {
    const odd = r % 2;
    for (let c = 0; c < cols - odd; c++) {
      const k = (c * 7 + r * 5) % 9; // fixed "randomness": same markup on server and client
      const [x, y] = at(face, (c + 0.5 + odd / 2) / cols, (r + 0.5) / rows).split(" ").map(Number);
      const rx = w * (0.38 + (k % 3) * 0.035);
      const ry = h * (0.34 + (k % 4) * 0.025);
      const tint = k < 4 ? "stone" : k < 7 ? "ochre" : "peach";
      groups[tint].push(`M${n(x - rx)} ${n(y)} a${n(rx)} ${n(ry)} 0 1 0 ${n(2 * rx)} 0 a${n(rx)} ${n(ry)} 0 1 0 ${n(-2 * rx)} 0`);
    }
  }
  const all = [...groups.stone, ...groups.ochre, ...groups.peach].join(" ");
  return (
    <>
      <Block tint="stone" d={quad(face)} />
      <Tone tint="ochre" d={groups.ochre.join(" ")} />
      <Tone tint="peach" d={groups.peach.join(" ")} o={0.8} />
      <Shade d={quad(face, 0, 1, shaded ? 0 : 0.68, 1)} o={0.5} />
      <Fine d={all} sw={1.2} />
    </>
  );
}

/** Flat stone coping along the top of a planter. */
const Coping = ({ d }: { d: string }) => <Block tint="stone" d={d} sw={1.8} />;

const LEAF = "M0 0 C-6 -6 -6.5 -16 0 -22 C6.5 -16 6 -6 0 0Z";
/** Leaf on white paper with a light outline, so the green stays fresh over the walls. */
const Blade = ({ x, y, rot, s }: { x: number; y: number; rot: number; s: number }) => (
  <g transform={`translate(${n(x)} ${y}) rotate(${rot}) scale(${s.toFixed(3)})`}>
    <Shape d={LEAF} fill="paper" ink={false} />
    <Shape d={LEAF} fill="sage" sw={1.5} />
  </g>
);

const STAR = "M0 -10 C1 -3 3 -1 10 0 C3 1 1 3 0 10 C-1 3 -3 1 -10 0 C-3 -1 -1 -3 0 -10Z";
/** The shared sparkle shape on white paper, so its yellow shows against the blue sky. */
const Star = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g data-idle="twinkle">
      <Shape d={STAR} fill="paper" ink={false} />
      <path className="f f-paper" d={STAR} fill="#f1c95f" fillOpacity={0.75} />
      <Ink d={STAR} sw={1.7} />
    </g>
  </g>
);

/** A full little plant: grass blades behind a fan of leaves. */
const Tuft = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <>
    <Ink
      d={`M${n(x - 6 * s)} ${y} q${n(-2 * s)} ${n(-10 * s)} ${n(-9 * s)} ${n(-14 * s)} M${n(x + 6 * s)} ${y} q${n(2 * s)} ${n(-11 * s)} ${n(9 * s)} ${n(-15 * s)}`}
      stroke="#7d9d6a"
      sw={1.5}
    />
    <Blade x={x - 4 * s} y={y} rot={-52} s={0.62 * s} />
    <Blade x={x + 4 * s} y={y} rot={50} s={0.62 * s} />
    <Blade x={x - 2 * s} y={y} rot={-24} s={0.86 * s} />
    <Blade x={x + 2 * s} y={y} rot={23} s={0.82 * s} />
    <Blade x={x} y={y} rot={-2} s={1.02 * s} />
  </>
);

/** Window: tinted glass with a shaded top, light glints, glazing bars, frame and sill. */
function Window({ face, cols, rail = 0.5, teal = false, sill = true }: {
  face: Face; cols: number; rail?: number; teal?: boolean; sill?: boolean;
}) {
  const d = quad(face);
  const frame = teal ? "#5f9ea3" : undefined;
  const bars = Array.from({ length: cols - 1 }, (_, i) => `M${at(face, (i + 1) / cols, 0)} L${at(face, (i + 1) / cols, 1)}`);
  const glints = Array.from({ length: cols }, (_, i) => {
    const u = i / cols, w = 1 / cols;
    const lo = rail + (1 - rail) * 0.75, hi = rail + (1 - rail) * 0.3;
    return `M${at(face, u + w * 0.3, lo)} L${at(face, u + w * 0.7, hi)}`;
  });
  return (
    <>
      <Shape d={d} fill="paper" ink={false} />
      <Tone d={d} tint="glass" o={0.75} />
      <Shade d={quad(face, 0, 1, 0, 0.26)} o={0.9} />
      <Ink d={glints.join(" ")} stroke="#ffffff" sw={1.8} />
      <Ink d={[...bars, `M${at(face, 0, rail)} L${at(face, 1, rail)}`].join(" ")} sw={teal ? 2.6 : 1.7} stroke={frame} />
      <Ink d={d} sw={teal ? 5 : 3} stroke={frame} />
      {teal && <Ink d={d} sw={1.3} />}
      {sill && (
        <Block
          d={`M${n(face.x0 - 4)} ${n(face.bl + 2)} L${n(face.x1 + 4)} ${n(face.br + 2)} L${n(face.x1 + 4)} ${n(face.br + 6)} L${n(face.x0 - 4)} ${n(face.bl + 6)} Z`}
          tint="stone"
          sw={1.5}
        />
      )}
    </>
  );
}

/** Slim pillars, each `[x, top, bottom, width]`, drawn as one path so the ink filter has room. */
type Pillar = readonly [number, number, number, number];
const BACK: Pillar[] = [[150, 272, 358, 5], [287, 264, 352, 6]];
const FRONT: Pillar[] = [
  [40, 280, 388, 6], [69, 277, 391, 6], [97, 274, 394, 6], [128, 270, 398, 7],
  [172, 266, 400, 8], [226, 260, 372, 9], [373, 262, 374, 9],
];
function Pillars({ list, sw }: { list: Pillar[]; sw: number }) {
  const box = (from: number) =>
    list.map(([x, t, b, w]) => `M${n(x + w * from)} ${t} L${x + w} ${t} L${x + w} ${b} L${n(x + w * from)} ${b} Z`).join(" ");
  return (
    <>
      <Block tint="stone" d={box(0)} sw={sw} />
      <Shade d={box(0.5)} o={0.9} />
    </>
  );
}

/**
 * Hero: the Institute of Palliative Medicine building, traced from
 * public/ipm.jpeg. DOM order is both paint order and drawing order (see
 * useSketch): ground, main block, verandah, planters, windows, accents.
 */
export default function IpmBuilding({ label, className = "" }: { label: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useSketch(ref, true, { duration: 1.1, spread: 2.8 });

  // The outlines are now hidden by useSketch, so lift the pre-paint [data-reveal] hiding.
  useIsoLayoutEffect(() => ref.current?.setAttribute("data-reveal-ready", ""), []);

  return (
    <div ref={ref} data-reveal="" role="img" aria-label={label} className={`sketch ${className}`} style={{ aspectRatio: "600 / 430" }}>
      <svg viewBox="0 0 600 430" fill="none" aria-hidden="true" focusable="false">
        <defs>
          {(Object.keys(TINTS) as Tint[]).map((t, i) => (
            <pattern key={t} id={`ipm-hatch-${t}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform={`rotate(${36 + i * 4})`}>
              <rect width="5" height="5" fill={TINTS[t]} opacity="0.46" />
              <line x1="1.2" y1="-1" x2="1.2" y2="6" stroke={TINTS[t]} strokeWidth="2.3" opacity="0.85" />
            </pattern>
          ))}
          <pattern id="ipm-shade" width="4.4" height="4.4" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">
            <line x1="1.2" y1="-1" x2="1.2" y2="6" stroke="#8c6557" strokeWidth="1.5" opacity="0.55" />
          </pattern>
        </defs>

        <Ground y={410} from={8} to={592} />
        <Shade d="M190 412 L578 410 L590 416 L214 420 Z" o={0.45} />

        {/* ── main block ── */}
        {/* low wing stepping down behind the verandah */}
        <Block tint="ochre" d="M224 206 L296 178 L296 236 L224 236 Z" />
        <Shade d="M224 212 L296 181 L296 194 L224 224 Z" />
        <Block tint="stone" d="M199 213 L296 172 L296 180 L201 221 Z" />
        {/* side wall (the shaded side), then the lighter front wall */}
        <Block tint="peach" d="M294 122 L465 43 L468 382 L294 372 Z" />
        <Tone tint="peach" d="M294 122 L465 43 L467 212 L294 240 Z" o={0.5} />
        <Shade d="M294 122 L465 43 L467 212 L294 240 Z" o={0.3} />
        <Block tint="ochre" d="M465 43 L567 60 L566 384 L468 382 Z" />
        {/* shade under the roof, down the far edge and under the floor ledge */}
        <Shade d="M294 124 L465 45 L465 64 L294 148 Z" o={0.8} />
        <Shade d="M466 45 L567 61 L567 76 L466 61 Z" o={0.8} />
        <Shade d="M552 74 L567 76 L566 382 L554 382 Z" o={0.4} />
        <Shade d="M384 228 L467 214 L467 226 L384 241 Z" o={0.75} />
        <Shade d="M467 215 L566 221 L566 231 L467 226 Z" o={0.65} />
        <Shade d="M386 256 L424 257 L438 272 L386 278 Z" o={0.9} />
        {/* floor ledge: a thin double line */}
        <Ink d="M384 226 L467 212 L566 218" sw={1.8} />
        <Fine d="M384 230 L467 216 L566 222" />
        {/* a few plaster marks */}
        <Fine d="M322 168 l9 -4 M334 171 l6 -3 M412 116 l10 -4 M420 121 l6 -2 M352 204 l9 -2 M436 176 l8 -2 M480 106 l9 1 M486 111 l5 1 M522 206 l9 1 M479 252 l8 0 M545 250 l8 1 M476 350 l8 0 M548 352 l7 0" />
        {/* sloping roof: white soffit under the eave, thin light edge with a fascia line */}
        <Block d="M264 136 L294 122 L294 138 Z" sw={1.6} />
        <Shade d="M266 136 L294 123 L294 138 Z" o={0.6} />
        <Block tint="stone" d="M261 128 L464 34 L579 53 L579 62 L465 44 L263 137 Z" />
        <Fine d="M262 131.5 L464 38 L579 56.5" sw={1.3} />
        {/* red pipe at the corner, with its brackets */}
        <Ink d="M424 257 L456 249 L458 376" stroke={PIPE} sw={3.6} />
        <Ink d="M452 274 L461 274 M452 306 L462 306 M453 340 L462 340" sw={1.6} />

        {/* ── verandah ── */}
        {/* open interior: shaded ceiling, lit back wall, pale floor */}
        <Shape fill="paper" ink={false} d="M112 270 L228 256 L383 262 L383 372 L296 410 L128 398 L112 392 Z" />
        <Tone tint="stone" d="M112 270 L228 256 L383 262 L383 283 L228 280 L112 290 Z" o={0.6} />
        <Shade d="M112 270 L228 256 L383 262 L383 283 L228 280 L112 290 Z" o={0.7} />
        <Block tint="ochre" d="M112 290 L228 280 L383 283 L383 354 L228 352 L112 362 Z" sw={1.6} />
        <Shade d="M112 290 L228 280 L383 283 L383 291 L228 288 L112 298 Z" o={0.6} />
        <Fine d="M112 356 L228 346 L383 348" />
        {/* floor edge with a step line */}
        <Ink d="M38 388 L128 399" />
        <Fine d="M40 392 L126 403" sw={1.3} />
        {/* paved ramp and its low wall */}
        <Block tint="stone" d="M294 374 L372 402 L350 411 L294 411 Z" sw={1.6} />
        <Fine d="M298 384 L356 407 M298 395 L338 410 M312 382 L298 390 M328 387 L304 402 M344 393 L320 408 M358 399 L338 410" />
        <Block tint="ochre" d="M286 351 L373 367 L373 406 L286 374 Z" />
        <Shade d="M286 358 L373 385 L373 405 L286 373 Z" o={0.55} />
        <Fine d="M287 355 L373 371" sw={1.3} />
        <Pillars list={BACK} sw={1.6} />
        <Pillars list={FRONT} sw={1.8} />
        {/* beam, roof parapet, flat roof slab */}
        <Block tint="stone" d="M36 268 L228 240 L386 248 L386 267 L228 264 L36 283 Z" sw={1.8} />
        <Shade d="M36 272 L198 247 L386 254 L386 261 L228 257 L36 279 Z" o={0.8} />
        <Block tint="stone" d="M72 262 L216 217 L390 228 L390 248 L198 240 Z" sw={1.8} />
        <Shade d="M150 240 L216 228 L390 238 L390 246 L198 236 Z" o={0.5} />
        <Fine d="M258 220 L258 235 M302 223 L302 238 M346 226 L346 241" sw={1.3} />
        <Block d="M22 267 L198 232 L423 245 L423 255 L198 247 L22 275 Z" />
        <Fine d="M24 270.5 L198 238 L423 249" sw={1.2} />

        {/* ── planters ── */}
        <Tuft x={64} y={361} s={0.72} />
        <Tuft x={91} y={362} s={0.72} />
        <StoneFace face={{ x0: 50, x1: 108, tl: 360, tr: 364, bl: 392, br: 398 }} cols={6} rows={4} />
        <Coping d="M47 357 L111 361 L111 366 L47 362 Z" />

        <Tuft x={148} y={358} s={0.8} />
        <Tuft x={201} y={361} s={0.95} />
        <Tuft x={251} y={361} s={0.8} />
        <Tuft x={279} y={360} s={0.9} />
        <StoneFace face={{ x0: 126, x1: 184, tl: 354, tr: 362, bl: 400, br: 413 }} cols={6} rows={5} shaded />
        <StoneFace face={{ x0: 184, x1: 297, tl: 362, tr: 359, bl: 413, br: 411 }} cols={11} rows={5} />
        <Coping d="M123 351 L184 359 L300 356 L300 362 L184 365 L123 357 Z" />

        {/* curved garden bed along the main block */}
        <Tuft x={408} y={374} s={0.75} />
        <Tuft x={434} y={378} s={0.85} />
        <Tuft x={487} y={381} s={1} />
        <Tuft x={549} y={381} s={0.8} />
        <Block tint="ochre" d="M373 367 C405 375 440 379 480 380 L575 380 L575 410 L480 412 C440 412 405 410 373 406 Z" />
        <Shade d="M373 394 C405 399 440 401 480 401 L575 399 L575 409 L480 411 C440 411 405 409 373 405 Z" o={0.7} />
        <Shade d="M373 369 C390 373 400 375 412 377 L412 409 L373 405 Z" o={0.35} />
        <Fine d="M374 372 C405 380 440 384 480 385 L574 385" sw={1.4} />

        {/* ── windows and doors ── */}
        <Window face={{ x0: 492, x1: 543, tl: 128, tr: 135, bl: 184, br: 190 }} cols={3} />
        <Block tint="glass" d="M543 135 L554 129 L554 185 L543 190 Z" sw={2.2} />
        <Fine d="M546 136 L551 133 L551 183 L546 186 Z" sw={1.2} />
        <Window teal face={{ x0: 502, x1: 540, tl: 276, tr: 279, bl: 332, br: 334 }} cols={2} />
        <Window face={{ x0: 402, x1: 436, tl: 278, tr: 276, bl: 330, br: 331 }} cols={2} />
        <Window face={{ x0: 309, x1: 361, tl: 293, tr: 294, bl: 349, br: 352 }} cols={4} rail={0.28} sill={false} />
        <Window face={{ x0: 247, x1: 274, tl: 295, tr: 295, bl: 328, br: 328 }} cols={2} />
        <Window face={{ x0: 190, x1: 215, tl: 298, tr: 296, bl: 330, br: 328 }} cols={2} />

        {/* ── accents: five small stars, spaced out in the open sky ── */}
        <Star x={44} y={196} s={1} />
        <Star x={98} y={118} s={0.7} />
        <Star x={162} y={164} s={0.6} />
        <Star x={196} y={62} s={1.1} />
        <Star x={312} y={48} s={0.7} />
      </svg>
    </div>
  );
}
