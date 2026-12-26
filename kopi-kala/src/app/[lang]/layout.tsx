import type { Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MotionRoot } from "@/components/motion";
import { ui } from "@/content/site";
import { langs, toLang } from "@/lib/i18n";
import "../globals.css";

const display = localFont({ src: "../../fonts/dela-gothic-one-latin-400-normal.woff2", weight: "400", variable: "--font-dela", display: "swap" });
const sans = localFont({ src: "../../fonts/figtree-latin-wght-normal.woff2", weight: "300 900", variable: "--font-figtree", display: "swap" });

export const viewport: Viewport = { themeColor: "#2b1610" };
export const generateStaticParams = () => langs.map((lang) => ({ lang }));

export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const lang = toLang((await params).lang);
  return (
    <html lang={lang} className={`${display.variable} ${sans.variable}`} data-scroll-behavior="smooth">
      <body>
        <MotionRoot>
          <a href="#main" className="sr-only z-50 bg-milk px-5 py-3 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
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
