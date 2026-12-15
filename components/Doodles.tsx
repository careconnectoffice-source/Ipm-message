"use client";

import { useRef } from "react";
import { useSketch } from "@/lib/useSketch";
import { Heart, Ink, Leaf, Shape, Sparkle } from "./illustrations/parts";

/** A few small sparkles twinkling around the hero building. */
export function HeroDoodles() {
  const ref = useRef<HTMLDivElement>(null);
  useSketch(ref, true, { duration: 1.2, spread: 1.2 });
  return (
    <div ref={ref} className="sketch pointer-events-none absolute inset-0" aria-hidden="true">
      <svg viewBox="0 0 1000 420" preserveAspectRatio="xMidYMax meet" fill="none" className="h-full w-full">
        <Sparkle x={60} y={300} s={1.4} />
        <Sparkle x={940} y={250} s={1.2} />
        <Sparkle x={560} y={30} s={1} />
      </svg>
    </div>
  );
}

/** Pair of small doodles flanking the key quote. */
export function QuoteDoodle({ side }: { side: "left" | "right" }) {
  const ref = useRef<HTMLDivElement>(null);
  useSketch(ref, true, { duration: 0.9, spread: 0.6 });
  return (
    <div ref={ref} className="sketch quote-doodle" aria-hidden="true">
      <svg viewBox="0 0 80 90" fill="none" className="h-full w-full">
        {side === "left" ? (
          <g data-idle="sway" data-origin="50% 100%">
            <Ink d="M40 86 C38 66 42 46 40 22" sw={2} />
            <Leaf x={40} y={66} rot={-55} />
            <Leaf x={40} y={52} rot={55} s={0.9} />
            <Leaf x={40} y={36} rot={-45} s={0.75} />
            <Leaf x={40} y={24} rot={0} s={0.7} />
          </g>
        ) : (
          <>
            <Heart x={40} y={50} s={1.7} hue="coral" />
            <Sparkle x={66} y={22} s={0.7} />
            <Sparkle x={14} y={76} s={0.5} />
          </>
        )}
      </svg>
    </div>
  );
}

/** Hand-drawn wavy pencil line that draws itself (section divider). */
export function PencilDivider({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useSketch(ref, true, { duration: 1.8, spread: 0.2 });
  return (
    <div ref={ref} className={`sketch pencil-divider ${className}`} aria-hidden="true">
      <svg viewBox="0 0 400 24" fill="none" className="h-auto w-full">
        <Ink d="M6 13 C34 5 58 21 90 12 C122 4 146 20 178 12 C210 4 234 20 266 12 C298 4 322 20 354 12 C370 8 384 10 394 12" stroke="#a4abb3" sw={1.8} />
      </svg>
    </div>
  );
}

/** Wide wavy ground line spanning the footer. */
export function GroundLine() {
  const ref = useRef<HTMLDivElement>(null);
  useSketch(ref, true, { duration: 2.2, spread: 0.3 });
  return (
    <div ref={ref} className="sketch ground-line" aria-hidden="true">
      <svg viewBox="0 0 1200 30" preserveAspectRatio="none" fill="none" className="block h-[30px] w-full">
        <Ink d="M0 16 C150 10 260 20 420 15 C580 10 700 21 860 15 C1000 10 1100 18 1200 14" sw={2} />
        <Ink d="M180 15 l-4 -8 M186 15 l3 -9 M940 14 l-3 -8 M946 14 l4 -8" sw={1.5} />
      </svg>
    </div>
  );
}

/** Tiny pencil heart used beside the hero kicker. */
export function KickerHeart() {
  const ref = useRef<HTMLSpanElement>(null);
  useSketch(ref, true, { duration: 0.8, spread: 0.1 });
  return (
    <span ref={ref} className="sketch kicker-heart" aria-hidden="true">
      <svg viewBox="-12 -12 24 22" fill="none">
        <Shape d="M0 7 C-6 3 -10 -1 -10 -4.5 C-10 -8 -7 -10 -4.5 -10 C-2.5 -10 -0.8 -8.8 0 -7 C0.8 -8.8 2.5 -10 4.5 -10 C7 -10 10 -8 10 -4.5 C10 -1 6 3 0 7Z" fill="coral" sw={1.6} />
      </svg>
    </span>
  );
}

/** Hand-drawn arrow curling downward under the hero text; floats gently. */
export function ScrollCue() {
  const ref = useRef<HTMLDivElement>(null);
  useSketch(ref, true, { duration: 1.2, spread: 0.5 });
  return (
    <div ref={ref} className="sketch scroll-cue" aria-hidden="true">
      <svg viewBox="0 0 34 64" fill="none">
        <g data-idle="float">
          <Ink d="M18 3 C6 10 6 20 16 24 C26 28 26 38 17 44 C13 47 14 52 17 58" sw={1.8} />
          <Ink d="M10 51 L17 59 L24 51" sw={1.8} />
        </g>
      </svg>
    </div>
  );
}
