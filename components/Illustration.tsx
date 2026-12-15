"use client";

import { useEffect, useRef, useState } from "react";
import type { IllustrationName } from "@/content/article";
import { IMAGE_ILLUSTRATIONS, SVG_ILLUSTRATIONS } from "./illustrations";
import { useSketch } from "@/lib/useSketch";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Decorative hand-drawn illustration. Renders an empty, fixed-ratio box until it
 * is ~400px from the viewport or the browser is idle (lazy), then mounts the SVG
 * (or WebP) and draws it when it scrolls into view.
 */
export default function Illustration({ name, className = "", ratio = "320 / 260" }: {
  name: IllustrationName;
  className?: string;
  ratio?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    if (!("IntersectionObserver" in window)) { setNear(true); return; }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } },
      { rootMargin: "400px 0px" }
    );
    io.observe(el);
    // Safety net: mount anyway once the browser is idle (the SVGs are small),
    // in case the observer never reports. Drawing still waits for scroll.
    const hasIdle = "requestIdleCallback" in window;
    const idle = hasIdle
      ? window.requestIdleCallback(() => setNear(true), { timeout: 4000 })
      : window.setTimeout(() => setNear(true), 2500);
    return () => {
      io.disconnect();
      if (hasIdle) window.cancelIdleCallback(idle);
      else clearTimeout(idle);
    };
  }, [near]);

  useSketch(ref, near);

  const img = IMAGE_ILLUSTRATIONS[name];
  const Svg = SVG_ILLUSTRATIONS[name];

  return (
    <div ref={ref} className={`sketch ${className}`} style={{ aspectRatio: img ? `${img.width} / ${img.height}` : ratio }} aria-hidden="true">
      {near &&
        (img ? (
          <img src={`${BASE}${img.src}`} width={img.width} height={img.height} alt="" loading="lazy" decoding="async" className="h-full w-full object-contain" />
        ) : (
          <Svg />
        ))}
    </div>
  );
}
