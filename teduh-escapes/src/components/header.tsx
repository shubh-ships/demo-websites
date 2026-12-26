"use client";
import { m } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { brand, contact, nav, ui } from "@/content/site";
import { href, stripLang, type Lang } from "@/lib/i18n";
import { whatsappLink } from "@/lib/whatsapp";
import { LangSwitch } from "./lang-switch";
import { Sheet } from "./sheet";

/** Clear over the opening photo, solid once the page scrolls. Every page opens on a dark photo. */
export function Header({ lang }: { lang: Lang }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const path = stripLang(usePathname());

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <p className="bg-canopy px-gutter py-1.5 text-center text-xs text-ivory">{ui.demo[lang]}</p>
      <header
        className={`sticky top-0 z-40 -mb-20 transition-colors duration-500 ${solid ? "bg-ivory text-charcoal" : "text-ivory"}`}
      >
        <div className="grid h-20 grid-cols-[1fr_auto] items-center px-gutter lg:grid-cols-[1fr_auto_1fr]">
          <nav aria-label={ui.menu[lang]} className="hidden gap-9 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.path}
                href={href(lang, item.path)}
                aria-current={path === item.path ? "page" : undefined}
                className="flex min-h-11 items-center decoration-1 underline-offset-8 hover:underline aria-[current=page]:underline"
              >
                {item.label[lang]}
              </Link>
            ))}
          </nav>
          <Link href={href(lang, "/")} aria-label={ui.home[lang]} className="flex min-h-11 items-center font-serif text-[1.7rem] leading-none">
            {brand}
          </Link>
          <div className="flex items-center justify-end gap-5">
            <LangSwitch lang={lang} className="hidden sm:flex" />
            <Link href={href(lang, "/booking")} className={`btn hidden !min-h-11 !px-5 sm:inline-flex ${solid ? "btn-leaf" : "btn-ivory"}`}>
              {ui.book[lang]}
            </Link>
            <button type="button" onClick={() => setOpen(true)} aria-label={ui.menu[lang]} aria-haspopup="dialog" className="-mr-3 grid size-12 place-items-center lg:hidden">
              <Menu aria-hidden strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </header>

      <Sheet open={open} onClose={() => setOpen(false)} label={ui.menu[lang]} className="bg-canopy text-ivory">
        <div className="flex min-h-full flex-col px-gutter pb-8">
          <div className="flex h-20 items-center justify-between">
            <span className="font-serif text-[1.7rem] leading-none">{brand}</span>
            <button type="button" onClick={() => setOpen(false)} aria-label={ui.close[lang]} className="-mr-3 grid size-12 place-items-center">
              <X aria-hidden strokeWidth={1.4} />
            </button>
          </div>
          <nav aria-label={ui.menu[lang]} className="my-auto py-8">
            {nav.map((item, i) => (
              <m.div key={item.path} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 * i, duration: 0.5 }}>
                <Link href={href(lang, item.path)} onClick={() => setOpen(false)} className="block py-3 font-serif text-5xl">
                  {item.label[lang]}
                </Link>
              </m.div>
            ))}
          </nav>
          <div className="space-y-4">
            <Link href={href(lang, "/booking")} onClick={() => setOpen(false)} className="btn btn-ivory w-full">
              {ui.book[lang]}
            </Link>
            <a href={whatsappLink(ui.waHello[lang])} target="_blank" rel="noopener" className="btn w-full border border-ivory/50">
              {ui.whatsapp[lang]}
            </a>
            <div className="flex items-center justify-between pt-2 text-sm">
              <span>{contact.whatsapp}</span>
              <LangSwitch lang={lang} />
            </div>
          </div>
        </div>
      </Sheet>
    </>
  );
}
