"use client";

import { useRef } from "react";
import { useSketch } from "@/lib/useSketch";
import { useIsoLayoutEffect } from "@/lib/useIsoLayoutEffect";
import { Cloud, Ground, Ink, Leaf, Shape, Sparkle } from "./parts";

/** Building-only pencil colours; the hatch below has the same geometry as SketchDefs. */
const TINTS = { ochre: "#ecc07c", peach: "#e6a07c", stone: "#bdb6ab" } as const;
type Tint = keyof typeof TINTS;
const PIPE = "#cf6557";
const PEBBLE = "#8d857b";

/**
 * An opaque block: white paper (hides whatever stands behind it), then the
 * coloured-pencil shading nudged off the line, then the ink outline.
 */
function Block({ d, tint, sw }: { d: string; tint?: Tint; sw?: number }) {
  return (
    <>
      <Shape d={d} fill="paper" ink={false} />
      {tint && <path className="f" d={d} fill={`url(#ipm-hatch-${tint})`} transform="translate(1.8 1.4)" />}
      <Ink d={d} sw={sw} />
    </>
  );
}

/** Rows of small pebble arcs filling a box whose top and bottom edges may slope. */
function pebbles(x0: number, x1: number, topL: number, topR: number, botL: number, botR: number) {
  const out: string[] = [];
  const rows = 4;
  for (let r = 0; r < rows; r++) {
    for (let x = x0 + (r % 2 ? 9 : 4), i = 0; x < x1 - 7; x += 11, i++) {
      if ((i * 3 + r * 5) % 7 === 0) continue; // leave gaps, like a quick sketch
      const t = (x - x0) / (x1 - x0);
      const top = topL + (topR - topL) * t;
      const bottom = botL + (botR - botL) * t;
      const y = top + ((bottom - top) * (r + 0.95)) / (rows + 0.3);
      out.push(`M${x.toFixed(1)} ${y.toFixed(1)} c0 -5 7 -5.4 7 -0.6`);
    }
  }
  return out.join(" ");
}

/** A tuft of leaves growing out of a planter. */
const Tuft = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <>
    <Leaf x={x - 3} y={y} rot={-42} s={0.72 * s} />
    <Leaf x={x + 3} y={y} rot={40} s={0.72 * s} />
    <Leaf x={x} y={y} rot={-4} s={0.95 * s} />
  </>
);

/** Window panes: paper glass, a dark frame and thin glazing bars. */
function Window({ d, bars, teal = false }: { d: string; bars: string; teal?: boolean }) {
  return (
    <>
      <Shape d={d} fill="paper" ink={false} />
      <Ink d={d} sw={teal ? 5 : 3} stroke={teal ? "#5f9ea3" : undefined} />
      <Ink d={bars} sw={teal ? 2.4 : 1.6} stroke={teal ? "#5f9ea3" : undefined} />
      {teal && <Ink d={d} sw={1.4} />}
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
              <rect width="5" height="5" fill={TINTS[t]} opacity="0.36" />
              <line x1="1.2" y1="-1" x2="1.2" y2="6" stroke={TINTS[t]} strokeWidth="2.3" opacity="0.85" />
            </pattern>
          ))}
        </defs>

        <Ground y={410} from={8} to={592} />

        {/* ── main block ── */}
        {/* low wing stepping down behind the verandah */}
        <Block tint="ochre" d="M224 206 L296 178 L296 236 L224 236 Z" />
        <Block tint="stone" d="M199 213 L296 172 L296 180 L201 221 Z" />
        {/* side wall, then front wall */}
        <Block tint="peach" d="M294 122 L465 43 L468 382 L294 372 Z" />
        <Block tint="ochre" d="M465 43 L567 60 L566 384 L468 382 Z" />
        {/* floor ledge */}
        <Ink d="M384 226 L467 212 L566 218" sw={1.8} />
        {/* sloping roof: white soffit under the eave, thin light edge */}
        <Block d="M264 136 L294 122 L294 138 Z" sw={1.6} />
        <Block tint="stone" d="M261 128 L464 34 L579 53 L579 62 L465 44 L263 137 Z" />
        {/* red pipe at the corner */}
        <Ink d="M424 257 L456 249 L458 376" stroke={PIPE} sw={3.6} />

        {/* ── verandah ── */}
        {/* open interior: pale ceiling and floor, lit back wall */}
        <Shape fill="paper" ink={false} d="M112 270 L228 256 L383 262 L383 372 L296 410 L128 398 L112 392 Z" />
        <Block tint="ochre" d="M112 290 L228 280 L383 283 L383 354 L228 352 L112 362 Z" sw={1.6} />
        {/* floor edge */}
        <Ink d="M38 388 L128 399" />
        {/* paved ramp and its low wall */}
        <Block tint="stone" d="M294 374 L372 402 L350 411 L294 411 Z" sw={1.6} />
        <Block tint="ochre" d="M286 351 L373 367 L373 406 L286 374 Z" />
        {/* slim pillars (back one first) */}
        <Block tint="stone" d="M287 264 L293 264 L293 352 L287 352 Z M150 272 L155 272 L155 358 L150 358 Z" sw={1.6} />
        <Block
          tint="stone"
          d="M40 280 L46 280 L46 389 L40 388 Z M69 277 L75 277 L75 392 L69 391 Z M97 274 L103 274 L103 395 L97 394 Z M128 270 L135 270 L135 399 L128 398 Z M172 266 L180 266 L180 400 L172 400 Z M226 260 L235 260 L235 372 L226 372 Z M373 262 L382 262 L382 374 L373 373 Z"
          sw={1.8}
        />
        {/* beam, roof parapet, flat roof slab */}
        <Block tint="stone" d="M36 268 L228 240 L386 248 L386 267 L228 264 L36 283 Z" sw={1.8} />
        <Block tint="stone" d="M72 262 L216 217 L390 228 L390 248 L198 240 Z" sw={1.8} />
        <Block d="M22 267 L198 232 L423 245 L423 255 L198 247 L22 275 Z" />

        {/* ── planters ── */}
        <Tuft x={64} y={362} s={0.8} />
        <Tuft x={88} y={363} s={0.7} />
        <Block tint="stone" d="M50 359 L108 363 L108 398 L50 392 Z" />
        <Ink d={pebbles(50, 108, 359, 363, 392, 398)} stroke={PEBBLE} sw={1.3} />

        <Tuft x={148} y={360} s={0.75} />
        <Tuft x={200} y={363} />
        <Tuft x={246} y={363} s={0.85} />
        <Tuft x={274} y={362} />
        <Block tint="stone" d="M126 354 L184 362 L184 413 L126 400 Z" />
        <Block tint="stone" d="M184 362 L297 359 L297 411 L184 413 Z" />
        <Ink d={pebbles(126, 184, 354, 362, 400, 413)} stroke={PEBBLE} sw={1.3} />
        <Ink d={pebbles(184, 297, 362, 359, 413, 411)} stroke={PEBBLE} sw={1.3} />

        {/* curved garden bed along the main block */}
        <Tuft x={420} y={377} s={0.8} />
        <Tuft x={488} y={383} s={1.05} />
        <Block tint="ochre" d="M373 367 C405 375 440 379 480 380 L575 380 L575 410 L480 412 C440 412 405 410 373 406 Z" />

        {/* ── windows and doors ── */}
        <Window d="M492 128 L543 135 L543 190 L492 184 Z" bars="M509 131 L509 186 M526 133 L526 188 M492 156 L543 162" />
        <Block d="M543 135 L553 130 L553 185 L543 190 Z" sw={2.2} />
        <Window teal d="M502 276 L540 279 L540 334 L502 332 Z" bars="M521 278 L521 333 M502 303 L540 306" />
        <Window d="M402 278 L436 276 L436 331 L402 330 Z" bars="M419 277 L419 330 M402 304 L436 303" />
        <Window d="M310 291 L358 292 L358 353 L310 347 Z" bars="M326 291 L326 349 M342 292 L342 351 M310 309 L358 310" />
        <Window d="M247 293 L273 293 L273 331 L247 331 Z" bars="M260 293 L260 331 M247 311 L273 311" />
        <Window d="M191 297 L214 295 L214 331 L191 333 Z" bars="M202 296 L202 332 M191 314 L214 312" />

        {/* ── accents ── */}
        <Cloud x={92} y={92} s={1.1} />
        <Sparkle x={48} y={190} s={1.1} />
        <Sparkle x={212} y={66} s={0.95} />
      </svg>
    </div>
  );
}
