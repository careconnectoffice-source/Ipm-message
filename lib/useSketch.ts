"use client";

import { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsoLayoutEffect } from "./useIsoLayoutEffect";
import { prefersReducedMotion, scheduleRefresh } from "./motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Brings a hand-drawn SVG to life, once, when it scrolls into view:
 * 1. ink outlines (`.i`) draw themselves (stroke-dashoffset),
 * 2. coloured-pencil shading (`.f`) fades in,
 * 3. idle loops start on `[data-idle]` groups: float | sway | steam | twinkle | drift.
 * Idle loops pause while the drawing is off-screen. Nothing runs with reduced motion.
 * For WebP illustrations (no `.i`), the image simply fades and rises in.
 */
export function useSketch(ref: RefObject<Element | null>, active = true, { duration = 1.1, spread = 1.5 } = {}) {
  useIsoLayoutEffect(() => {
    const root = ref.current;
    if (!active || !root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const inks = gsap.utils.toArray<SVGGeometryElement>(".i");
      const fills = gsap.utils.toArray<SVGElement>(".f");
      const img = root.querySelector("img");

      const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: "top 85%", once: true } });
      if (inks.length) {
        inks.forEach((p) => {
          const len = Math.ceil(p.getTotalLength()) + 2;
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });
        tl.to(inks, { strokeDashoffset: 0, duration, ease: "power1.inOut", stagger: { amount: spread } });
      }
      if (fills.length) {
        gsap.set(fills, { opacity: 0 });
        tl.to(fills, { opacity: 1, duration: 1.2, ease: "sine.out", stagger: { amount: 0.6 } }, inks.length ? "-=0.6" : 0);
      }
      if (img) tl.fromTo(img, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1.4, ease: "power2.out" }, 0);

      // Idle motion: slow, small, transform/opacity only.
      const r = gsap.utils.random;
      const loops: gsap.core.Tween[] = [];
      const loop = (target: Element, vars: gsap.TweenVars) =>
        loops.push(gsap.to(target, { repeat: -1, yoyo: true, ease: "sine.inOut", paused: true, delay: r(0, 1.5), ...vars }));

      gsap.utils.toArray<SVGGElement>("[data-idle]").forEach((g) => {
        const origin = g.getAttribute("data-origin") || "50% 50%";
        switch (g.getAttribute("data-idle")) {
          case "float": loop(g, { y: -5, duration: r(2.8, 3.6) }); break;
          case "drift": loop(g, { x: 8, duration: r(5, 7) }); break;
          case "sway":
            gsap.set(g, { rotation: -2.5, transformOrigin: origin });
            loop(g, { rotation: 2.5, duration: r(3.2, 4.4) });
            break;
          case "steam":
            loops.push(
              gsap.fromTo(g, { y: 2, opacity: 0.85 }, { y: -6, opacity: 0.25, duration: r(2.2, 2.8), repeat: -1, yoyo: true, ease: "sine.inOut", paused: true })
            );
            break;
          case "twinkle":
            gsap.set(g, { transformOrigin: "50% 50%" });
            loop(g, { scale: 0.78, opacity: 0.6, duration: r(1.8, 2.6) });
            break;
        }
      });

      if (loops.length) {
        ScrollTrigger.create({
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => loops.forEach((t) => (self.isActive ? t.play() : t.pause())),
        });
      }
    }, root);
    // Lazily mounted drawings register late: let ScrollTrigger re-check positions.
    scheduleRefresh();

    return () => ctx.revert();
  }, [active]);
}
