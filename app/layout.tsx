import type { Metadata, Viewport } from "next";
import { Caveat, Chilanka, Inter, Manjari } from "next/font/google";
import "./globals.css";
import LanguageProvider from "@/components/LanguageProvider";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import SketchDefs from "@/components/illustrations/SketchDefs";
import { article } from "@/content/article";

const inter = Inter({ subsets: ["latin"], variable: "--font-en", display: "swap" });
// Malayalam text: Manjari (SMC) — soft, rounded, very readable in long paragraphs.
const manjari = Manjari({ subsets: ["malayalam", "latin"], weight: ["400", "700"], variable: "--font-ml", display: "swap" });
// Hand-lettered numerals (01, 02…) only; never used for Malayalam text.
const caveat = Caveat({ subsets: ["latin"], weight: ["500"], variable: "--font-hand", display: "swap" });
// Handwritten Malayalam, for the hero kicker when Malayalam is active.
const chilanka = Chilanka({ subsets: ["malayalam"], weight: "400", variable: "--font-hand-ml", display: "swap" });

// Static export can't vary metadata per language at build time, so the HTML ships
// with Malayalam (the default) and the client updates title/description on switch.
const ml = article.ml.meta;
export const metadata: Metadata = {
  title: ml.title,
  description: ml.description,
  openGraph: {
    type: "article",
    title: ml.title,
    description: ml.description,
    locale: "ml_IN",
    alternateLocale: ["en_IN"],
    siteName: "Institute of Palliative Medicine",
  },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#BFE3FF" };

// Runs before first paint: adds `motion` to <html> (unless reduced motion is on) so
// reveal targets start hidden with no flash. If the app's JS never takes over,
// the class is removed after 4s and everything shows statically.
const motionScript = `(function(){try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;var d=document.documentElement;d.classList.add('motion');setTimeout(function(){if(!window.__ipmMotion)d.classList.remove('motion')},4000)}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ml" className={`${inter.variable} ${manjari.variable} ${caveat.variable} ${chilanka.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        <SketchDefs />
        <LanguageProvider>
          <SmoothScroll />
          <Header />
          <main id="content" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
