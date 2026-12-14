"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "./LanguageProvider";
import { splitLines } from "@/lib/splitLines";
import { useIsoLayoutEffect } from "@/lib/useIsoLayoutEffect";
import { EASE, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const pad = (n: number) => String(n).padStart(2, "0");

export default function Article() {
  const { lang, content: c } = useLanguage();
  const root = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const prevLang = useRef(lang);

  // Runs on mount and whenever the language changes (the article is re-keyed).
  useIsoLayoutEffect(() => {
    const main = document.getElementById("content");
    const switched = prevLang.current !== lang;
    prevLang.current = lang;
    if (prefersReducedMotion() || !root.current) return;
    // Soft fade when the language changes (never blocks the switch itself).
    if (main && switched) gsap.fromTo(main, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: EASE, overwrite: true });

    let cancelled = false;
    const ctx = gsap.context(() => {
      // Hide everything that will reveal on scroll (before first paint).
      gsap.set(".reveal", { opacity: 0, y: 16 });
      ScrollTrigger.batch(".reveal", {
        start: "top 92%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { opacity: 1, y: 0, duration: 0.7, ease: EASE, stagger: 0.1, overwrite: true }),
      });

      // Title: hidden until fonts are ready so line breaks are measured correctly.
      const title = titleRef.current;
      if (title) {
        gsap.set(title, { opacity: 0 });
        document.fonts.ready.then(() => {
          if (cancelled) return;
          ctx.add(() => {
            const lines = splitLines(title, c.title);
            gsap.set(title, { opacity: 1 });
            gsap.fromTo(
              lines,
              { opacity: 0, y: 24 },
              {
                opacity: 1, y: 0, duration: 0.8, ease: EASE, stagger: 0.12,
                // Restore plain text so it reflows naturally on resize.
                onComplete: () => { title.textContent = c.title; },
              }
            );
            ScrollTrigger.refresh();
          });
        });
      }
    }, root);

    return () => { cancelled = true; ctx.revert(); };
  }, [lang]);

  return (
    <article ref={root} key={lang} lang={c.htmlLang} className="article">
      <h1 className="title">
        <span ref={titleRef}>{c.title}</span>
      </h1>

      <div className="space-y-6">
        {c.intro.map((t, i) => <p key={i} className="reveal">{t}</p>)}
        <p className="reveal font-medium">{c.question}</p>
      </div>

      <ol className="mt-14 space-y-12">
        {c.points.map((p, i) => (
          <li key={i} className="reveal">
            <span className="num" aria-label={`${c.ui.numberLabel} ${i + 1}`}>{pad(i + 1)}</span>
            {p.heading && <h2 className="subhead">{p.heading}</h2>}
            {p.body && <div className="space-y-4">{p.body.map((t, j) => <p key={j}>{t}</p>)}</div>}
            {p.bullets && (
              <ul className="bullets">
                {p.bullets.map((b, j) => (
                  <li key={j}><strong className="font-semibold">{b.label}:</strong> {b.text}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>

      <section className="reveal mt-16 border-t border-line pt-10" aria-labelledby="contact-h">
        <h2 id="contact-h" className="subhead">{c.contact.heading}</h2>
        <ul className="bullets">
          {c.contact.items.map((it, i) => (
            <li key={i}>
              <strong className="font-semibold">{it.label}:</strong>{" "}
              {it.values.map((v, j) => (
                <span key={j}>
                  {j > 0 && ", "}
                  {v.href ? <a href={v.href} {...(v.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{v.text}</a> : v.text}
                </span>
              ))}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
