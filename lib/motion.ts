import { ScrollTrigger } from "gsap/ScrollTrigger";

/** True when the user asked the OS/browser to minimise motion. */
export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Soft, human easing used across the site. */
export const EASE = "power3.out";

/** Shared text-reveal timing (one place to tune it). */
export const REVEAL = { yPercent: 70, duration: 0.8, stagger: 0.08, start: "top 88%", end: "bottom 8%" } as const;

/**
 * Tell the inline <head> script that animations took over, so its safety
 * timeout doesn't un-hide the content (see app/layout.tsx).
 */
export function markMotionReady() {
  (window as unknown as { __ipmMotion?: boolean }).__ipmMotion = true;
}

/** Many components ask for a refresh at once (fonts, language switch): batch them. */
let refreshTimer: ReturnType<typeof setTimeout> | undefined;
export function scheduleRefresh() {
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 120);
}
