"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal";
import { HeroDoodles, KickerHeart, ScrollCue } from "./Doodles";
import Marked from "./Marked";
import { useLanguage } from "./LanguageProvider";
import { useIsoLayoutEffect } from "@/lib/useIsoLayoutEffect";
import { markMotionReady, prefersReducedMotion } from "@/lib/motion";
import type { HeroImage } from "@/lib/heroImage";

gsap.registerPlugin(ScrollTrigger);

/** Fixed positions (left %, top %, size px) so server and client render the same markup. */
const SEEDS = [
  [8, 72, 14], [17, 48, 10], [26, 80, 12], [34, 58, 9], [44, 76, 13], [52, 40, 8],
  [61, 70, 11], [69, 52, 9], [77, 82, 14], [86, 60, 10], [93, 74, 9], [12, 30, 8],
] as const;

const CLOUDS = ["cloud-a", "cloud-b", "cloud-c"] as const;

function Seed() {
  // A dandelion seed: a few fine filaments over a short stem.
  return (
    <svg viewBox="0 0 20 28" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" className="h-full w-full">
      <path d="M10 10v16" />
      <path d="M10 10 3 3M10 10l7-7M10 10V1M10 10 1 8M10 10l9-2M10 10 5 1.5M10 10l5-8.5" />
      <circle cx="10" cy="26" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Hero({ image }: { image: HeroImage | null }) {
  const { lang, content: c } = useLanguage();
  const root = useRef<HTMLElement>(null);

  // Ambient motion: runs once; text reveals are handled by <Reveal>.
  useIsoLayoutEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    markMotionReady();
    const r = gsap.utils.random;

    const ctx = gsap.context(() => {
      // Building: a slow, soft arrival (only when the image exists).
      const building = root.current?.querySelector<HTMLElement>(".hero-building");
      if (building) {
        gsap.fromTo(building, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 2, ease: "power2.out", delay: 0.4 });
        building.setAttribute("data-reveal-ready", "");
      }

      // Grid: very slow parallax (~8% of its height) while the hero scrolls away.
      gsap.to(".hero-grid", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });

      // Clouds drift side to side over a minute or more.
      gsap.utils.toArray<HTMLElement>(".hero-cloud").forEach((el, i) => {
        gsap.to(el, { xPercent: i % 2 ? -22 : 22, duration: 70 + i * 20, ease: "sine.inOut", yoyo: true, repeat: -1 });
      });

      // Dandelion seeds float up and fade, then start again.
      gsap.utils.toArray<HTMLElement>(".hero-seed").forEach((el) => {
        gsap.fromTo(
          el,
          { x: 0, y: 0, rotation: r(-15, 15) },
          {
            x: r(-30, 70),
            y: -r(120, 240),
            rotation: r(-40, 40),
            keyframes: { opacity: [0, 0.75, 0.75, 0] },
            duration: r(18, 30),
            ease: "none",
            delay: r(0, 12),
            repeat: -1,
            repeatDelay: r(0, 6),
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="hero relative isolate flex min-h-[100svh] flex-col overflow-hidden" aria-labelledby="hero-title">
      {/* z-0: grid, rays, clouds (decorative) */}
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-rays" aria-hidden="true" />
      {CLOUDS.map((k) => <div key={k} className={`hero-cloud ${k}`} aria-hidden="true" />)}

      {/* z-20: text over the sky */}
      <div key={lang} className="relative z-20 mx-auto w-full max-w-[880px] px-5 pt-28 text-center sm:pt-36">
        <p className="hero-kicker-row">
          <KickerHeart />
          <Reveal as="span" className="hero-kicker">{c.hero.kicker}</Reveal>
          <KickerHeart />
        </p>
        <Reveal as="h1" id="hero-title" className="hero-title">
          <Marked text={c.title} phrase={c.titleHighlight} variant="underline" />
        </Reveal>
        <Reveal as="p" className="hero-subtitle" delay={0.25}>{c.hero.subtitle}</Reveal>
        <ScrollCue />
      </div>

      {/* z-10: the building, anchored to the bottom and melting into white, with doodles around it */}
      <div className="relative z-10 mx-auto mt-auto w-full pt-10 md:w-[70%]">
        {image ? (
          <div className="hero-building">
            <Image
              src={image.src}
              width={image.width}
              height={image.height}
              alt={c.hero.imageAlt}
              preload
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 768px) 70vw, 100vw"
              className="block h-auto max-h-[62svh] w-full object-contain object-bottom"
            />
          </div>
        ) : (
          <div className="aspect-[1000/420]" aria-hidden="true" />
        )}
        <HeroDoodles />
      </div>

      {/* z-30: floating seeds, in front of the building but never blocking clicks */}
      <div className="pointer-events-none absolute inset-0 z-30" aria-hidden="true">
        {SEEDS.map(([left, top, size], i) => (
          <span
            key={i}
            className="hero-seed absolute"
            style={{ left: `${left}%`, top: `${top}%`, width: size, height: size * 1.4 }}
          >
            <Seed />
          </span>
        ))}
      </div>
    </section>
  );
}
