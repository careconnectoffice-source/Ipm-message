"use client";

import { useLanguage } from "./LanguageProvider";
import type { Lang } from "@/content/article";

const OPTIONS: { code: Lang; label: string; aria: string }[] = [
  { code: "ml", label: "മലയാളം", aria: "മലയാളത്തിൽ വായിക്കുക" },
  { code: "en", label: "English", aria: "Read in English" },
];

/** Fixed header: site name + "മലയാളം | English" language switch (44px+ tap targets). */
export default function Header() {
  const { lang, content, setLang } = useLanguage();

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[700px] items-center justify-between px-5">
        <span className="text-sm font-semibold tracking-[0.2em]">{content.ui.siteName}</span>
        <div role="group" aria-label="Language" className="-mr-3 flex items-center">
          {OPTIONS.map((o, i) => (
            <span key={o.code} className="flex items-center">
              {i > 0 && <span aria-hidden="true" className="text-line select-none">|</span>}
              <button
                type="button"
                lang={o.code}
                aria-label={o.aria}
                aria-pressed={lang === o.code}
                onClick={() => setLang(o.code)}
                className={`lang-btn inline-flex min-h-11 min-w-11 items-center justify-center px-3 text-sm ${
                  lang === o.code ? "font-semibold text-ink" : "text-muted"
                }`}
              >
                {o.label}
              </button>
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
