import type { Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MotionRoot } from "@/components/motion";
import { ui } from "@/content/site";
import { langs, toLang } from "@/lib/i18n";
import "../globals.css";

const head = localFont({ src: "../../fonts/schibsted-grotesk-latin-wght-normal.woff2", weight: "400 900", variable: "--font-schibsted", display: "swap" });
const read = localFont({
  src: [
    { path: "../../fonts/newsreader-latin-wght-normal.woff2", style: "normal", weight: "200 800" },
    { path: "../../fonts/newsreader-latin-wght-italic.woff2", style: "italic", weight: "200 800" },
  ],
  variable: "--font-newsreader",
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#0b5a43" };
export const generateStaticParams = () => langs.map((lang) => ({ lang }));

export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const lang = toLang((await params).lang);
  return (
    <html lang={lang} className={`${head.variable} ${read.variable}`} data-scroll-behavior="smooth">
      <body>
        <MotionRoot>
          <a href="#main" className="sr-only z-50 bg-paper px-5 py-3 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
            {ui.skip[lang]}
          </a>
          <Header lang={lang} />
          <main id="main">{children}</main>
          <Footer lang={lang} />
        </MotionRoot>
      </body>
    </html>
  );
}
