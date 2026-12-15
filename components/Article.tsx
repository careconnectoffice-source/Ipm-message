"use client";

import { useLanguage } from "./LanguageProvider";
import Reveal from "./Reveal";
import Marked from "./Marked";
import KeyMessage from "./KeyMessage";
import Illustration from "./Illustration";
import { PencilDivider } from "./Doodles";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Open, editorial article on white: each section pairs a hand-drawn
 * illustration with its title and text, alternating sides on desktop.
 * Re-keyed by language so every reveal is rebuilt.
 */
export default function Article() {
  const { lang, content: c } = useLanguage();

  return (
    <article key={lang} lang={c.htmlLang} className="article mx-auto w-full max-w-[1080px] px-5">
      {/* intro */}
      <section className="story">
        <div className="story-art"><Illustration name="home" /></div>
        <div className="story-text">
          {c.intro.map((t, i) => <Reveal as="p" key={i} className="lead">{t}</Reveal>)}
        </div>
      </section>

      <KeyMessage text={c.question} highlight={c.questionHighlight} />

      {c.sections.map((s, i) => (
        <div key={i}>
          {i > 0 && <PencilDivider className="my-[clamp(3.5rem,3rem+4vw,7rem)]" />}
          <section className={`story ${i % 2 === 0 ? "story--flip" : ""}`} aria-labelledby={`s-${i}`}>
            <div className="story-art"><Illustration name={s.illustration} /></div>
            <div className="story-text">
              <Reveal as="span" className="story-num" aria-label={`${c.ui.numberLabel} ${i + 1}`}>{pad(i + 1)}</Reveal>
              <Reveal as="h2" id={`s-${i}`} className="story-title">
                <Marked text={s.heading} phrase={s.highlight} variant={i % 2 === 0 ? "highlight" : "underline"} />
              </Reveal>
              {s.body?.map((t, j) => <Reveal as="p" key={j} className="story-p">{t}</Reveal>)}
              {s.notes?.map((n, j) => (
                <div key={j} className="note">
                  <Reveal as="p" className="note-label">{n.label}</Reveal>
                  <Reveal as="p" className="story-p">{n.text}</Reveal>
                </div>
              ))}
            </div>
          </section>
        </div>
      ))}
    </article>
  );
}
