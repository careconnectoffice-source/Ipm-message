"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { article, ArticleContent, DEFAULT_LANG, Lang, STORAGE_KEY } from "@/content/article";
import { useIsoLayoutEffect } from "@/lib/useIsoLayoutEffect";

interface Ctx { lang: Lang; content: ArticleContent; setLang: (l: Lang) => void }
const LanguageContext = createContext<Ctx | null>(null);

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}

export default function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Always start with Malayalam so server and first client render match.
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);
  const langRef = useRef<Lang>(DEFAULT_LANG);

  // Restore saved choice before first paint.
  useIsoLayoutEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "ml") { langRef.current = saved; setLangState(saved); }
    } catch { /* storage unavailable — keep default */ }
  }, []);

  // Keep <html lang>, <title> and meta description in step with the language.
  useEffect(() => {
    const c = article[lang];
    document.documentElement.lang = c.htmlLang;
    document.title = c.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", c.meta.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", c.meta.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", c.meta.description);
  }, [lang]);

  // Switch immediately (no waiting on animations); <Article> fades the new text in.
  const setLang = useCallback((next: Lang) => {
    if (next === langRef.current) return;
    langRef.current = next;
    try { localStorage.setItem(STORAGE_KEY, next); } catch { /* ignore */ }
    window.scrollTo(0, 0);
    setLangState(next);
  }, []);

  const value = useMemo(() => ({ lang, content: article[lang], setLang }), [lang, setLang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
