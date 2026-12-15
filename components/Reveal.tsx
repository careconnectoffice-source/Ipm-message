"use client";

import { createElement, HTMLAttributes, ReactNode, useRef } from "react";
import { useTextReveal } from "@/lib/useTextReveal";

type Tag = "h1" | "h2" | "h3" | "p" | "li" | "span" | "div" | "blockquote";

interface RevealProps extends HTMLAttributes<HTMLElement> {
  as?: Tag;
  /** Seconds to wait after the trigger fires (e.g. hero subtitle after title). */
  delay?: number;
  children: ReactNode;
}

/**
 * Scroll-reveal wrapper: words rise and fade in line by line, every time the
 * element enters the viewport. Works with rich children (links, bold, marks).
 */
export default function Reveal({ as = "div", delay = 0, children, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  useTextReveal(ref, delay);
  return createElement(as, { ref, "data-reveal": "", ...rest }, children);
}
