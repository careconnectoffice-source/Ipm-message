import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Malayalam } from "next/font/google";
import "./globals.css";
import LanguageProvider from "@/components/LanguageProvider";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import { article } from "@/content/article";

const inter = Inter({ subsets: ["latin"], variable: "--font-en", display: "swap" });
const noto = Noto_Sans_Malayalam({ subsets: ["malayalam", "latin"], variable: "--font-ml", display: "swap" });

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
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ml" className={`${inter.variable} ${noto.variable}`}>
      <body>
        <LanguageProvider>
          <a href="#content" className="skip">Skip to content</a>
          <SmoothScroll />
          <Header />
          <main id="content" className="mx-auto w-full max-w-[700px] px-5 pb-24 pt-28 sm:pt-36">
            {children}
          </main>
        </LanguageProvider>
      </body>
    </html>
  );
}
