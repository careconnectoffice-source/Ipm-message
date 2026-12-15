"use client";

import { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { groupLines, splitWords } from "./splitLines";
import { useIsoLayoutEffect } from "./useIsoLayoutEffect";
import { EASE, REVEAL, markMotionReady, prefersReducedMotion, scheduleRefresh } from "./motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Repeating line-by-line reveal.
 * Plays every time the element enters the viewport (scrolling down or back up)
 * and resets to hidden when it leaves either edge. Lines are measured at play
 * time, so it stays correct after resizes. Hand-drawn scribbles inside
 * (`[data-scribble]`, pathLength=1) draw after the words.
 * Only transform and opacity change, so nothing shifts while resetting.
 */
export function useTextReveal(ref: RefObject<HTMLElement | null>, delay = 0) {
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    markMotionReady();

    const { words, revert } = splitWords(el);
    const scribbles = Array.from(el.querySelectorAll<SVGPathElement>("[data-scribble]"));
    let tl: gsap.core.Timeline | null = null;

    // Play/reset tweens are managed by hand (not recorded in the context),
    // so repeated scrolling doesn't pile up recorded animations.
    const hide = () => {
      tl?.kill();
      tl = null;
      if (words.length) gsap.set(words, { yPercent: REVEAL.yPercent, opacity: 0 });
      if (scribbles.length) gsap.set(scribbles, { strokeDasharray: 1, strokeDashoffset: 1 });
    };

    const play = () => {
      tl?.kill();
      tl = gsap.timeline({ delay });
      groupLines(words).forEach((line, i) => {
        tl!.to(line, { yPercent: 0, opacity: 1, duration: REVEAL.duration, ease: EASE }, i * REVEAL.stagger);
      });
      if (scribbles.length) tl.to(scribbles, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }, "-=0.35");
    };

    hide();
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: REVEAL.start,
        end: REVEAL.end,
        onEnter: play,
        onEnterBack: play,
        onLeave: hide,
        onLeaveBack: hide,
      });
    });
    el.setAttribute("data-reveal-ready", "");
    scheduleRefresh();

    return () => {
      tl?.kill();
      ctx.revert();
      if (scribbles.length) gsap.set(scribbles, { clearProps: "strokeDasharray,strokeDashoffset" });
      revert();
      el.removeAttribute("data-reveal-ready");
    };
  }, [delay]);
}
