import type { Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MotionRoot } from "@/components/motion";
import { ui } from "@/content/site";
import { langs, toLang } from "@/lib/i18n";
import "../globals.css";

const serif = localFont({
  src: [
    { path: "../../fonts/ibarra-real-nova-latin-wght-normal.woff2", style: "normal", weight: "400 700" },
    { path: "../../fonts/ibarra-real-nova-latin-wght-italic.woff2", style: "italic", weight: "400 700" },
  ],
  variable: "--font-ibarra",
  display: "swap",
});
const sans = localFont({
  src: "../../fonts/hanken-grotesk-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-hanken",
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#2c382b" };
export const generateStaticParams = () => langs.map((lang) => ({ lang }));

export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const lang = toLang((await params).lang);
  return (
    <html lang={lang} className={`${serif.variable} ${sans.variable}`} data-scroll-behavior="smooth">
      <body>
        <MotionRoot>
          <a href="#main" className="sr-only z-50 bg-ivory px-5 py-3 text-charcoal focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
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
