"use client";

import { useLanguage } from "./LanguageProvider";
import { LANG_OPTIONS } from "@/content/article";
import { Shape } from "./illustrations/parts";

const HEART = "M12 20 C6 16 2.5 12.5 2.5 8.5 C2.5 5.5 5 3.5 7.5 3.5 C9.5 3.5 11.2 4.7 12 6.5 C12.8 4.7 14.5 3.5 16.5 3.5 C19 3.5 21.5 5.5 21.5 8.5 C21.5 12.5 18 16 12 20Z";

/**
 * Fixed header: a small pencil heart + IPM, and the language switch.
 * The active language carries a hand-drawn underline that redraws on switch.
 * Always transparent: it floats over the sky and the page, with no bar behind it.
 */
export default function Header() {
  const { lang, content, setLang } = useLanguage();
  return (
    <>
      <a href="#content" className="skip">{content.ui.skipLink}</a>
      <header className="site-header fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex h-16 max-w-[1100px] items-center justify-between px-5">
          <span className="brand">
            <svg viewBox="0 0 24 24" fill="none" className="sketch brand-heart" aria-hidden="true" focusable="false">
              <Shape d={HEART} fill="coral" sw={1.6} />
            </svg>
            {content.ui.siteName}
          </span>

          <div role="group" aria-label={content.ui.languageGroup} className="lang-switch">
            {LANG_OPTIONS.map((o, i) => (
              <span key={o.code} className="flex items-center">
                {i > 0 && (
                  <svg viewBox="0 0 8 20" className="lang-sep" aria-hidden="true" focusable="false">
                    <path d="M6 2 C5 8 3 13 2 18" />
                  </svg>
                )}
                <button
                  type="button"
                  lang={o.code}
                  aria-label={o.aria}
                  aria-pressed={lang === o.code}
                  onClick={() => setLang(o.code)}
                  className="lang-btn"
                >
                  <span className="relative">
                    {o.label}
                    <svg viewBox="0 0 100 12" preserveAspectRatio="none" className="lang-scribble" aria-hidden="true" focusable="false">
                      <path pathLength={1} d="M3 7 C22 3 40 10 58 6 C74 3 86 8 97 5" />
                    </svg>
                  </span>
                </button>
              </span>
            ))}
          </div>
        </div>
      </header>
    </>
  );
}
