"use client";

import { useLanguage } from "./LanguageProvider";
import Reveal from "./Reveal";
import Illustration from "./Illustration";
import { GroundLine } from "./Doodles";

/** White footer: a small scene on a hand-drawn ground line, closing words, one CTA, contacts. */
export default function SiteFooter() {
  const { lang, content: c } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer key={lang} lang={c.htmlLang} className="site-footer" aria-labelledby="contact-h">
      <div className="footer-scene">
        <Illustration name="footer" ratio="420 / 220" />
      </div>
      <GroundLine />

      <div className="mx-auto max-w-[1080px] px-5 text-center">
        <Reveal as="p" className="footer-closing">{c.footer.closing}</Reveal>
        <a href={c.footer.ctaHref} className="pill">{c.footer.cta}</a>

        <Reveal as="h2" id="contact-h" className="footer-heading">{c.contact.heading}</Reveal>
        <ul className="footer-contacts">
          {c.contact.items.map((it, i) => (
            <Reveal as="li" key={i}>
              <span className="footer-label">{it.label}</span>{" "}
              {it.values.map((v, j) => (
                <span key={j}>
                  {j > 0 && ", "}
                  {v.href ? (
                    <a href={v.href} {...(v.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      {v.text}
                    </a>
                  ) : (
                    v.text
                  )}
                </span>
              ))}
            </Reveal>
          ))}
        </ul>
        <Reveal as="p" className="copyright">
          <span suppressHydrationWarning>{`© ${year}`}</span> {c.footer.copyright}
        </Reveal>
      </div>
    </footer>
  );
}
