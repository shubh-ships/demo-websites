"use client";
import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { brand, contact, nav, ui } from "@/content/site";
import { href, stripLang, type Lang } from "@/lib/i18n";
import { whatsappLink } from "@/lib/whatsapp";
import { LangSwitch } from "./lang-switch";
import { Sheet } from "./sheet";

export function Header({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const path = stripLang(usePathname());
  return (
    <>
      <header className="sticky top-0 z-40 bg-espresso text-cream">
        <div className="flex h-16 items-center gap-6 px-gutter">
          <Link href={href(lang, "/")} aria-label={ui.home[lang]} className="mr-auto flex min-h-11 items-center font-display text-xl tracking-tight sm:text-2xl">
            {brand}
          </Link>
          <nav aria-label={ui.open[lang]} className="hidden gap-8 font-bold lg:flex">
            {nav.map((n) => (
              <Link key={n.path} href={href(lang, n.path)} aria-current={path === n.path ? "page" : undefined} className="flex min-h-11 items-center decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline">
                {n.label[lang]}
              </Link>
            ))}
          </nav>
          <LangSwitch lang={lang} className="hidden sm:flex" />
          <Link href={href(lang, "/reservation")} className="btn btn-terra -mr-gutter hidden !min-h-16 sm:inline-flex">
            {ui.reserve[lang]}
          </Link>
          <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={ui.open[lang]} className="-mr-2 grid size-12 place-items-center sm:mr-0 lg:hidden">
            <span aria-hidden className="grid gap-1.5">
              <span className="block h-1 w-7 bg-current" />
              <span className="block h-1 w-7 bg-current" />
            </span>
          </button>
        </div>
      </header>
      <Sheet open={open} onClose={() => setOpen(false)} label={ui.menu[lang]} className="bg-terra text-milk">
        <div className="flex min-h-full flex-col px-gutter pb-6">
          <div className="flex h-16 items-center justify-between">
            <span className="font-display text-xl">{brand}</span>
            <button type="button" onClick={() => setOpen(false)} aria-label={ui.close[lang]} className="-mr-2 grid size-12 place-items-center">
              <X aria-hidden strokeWidth={3} />
            </button>
          </div>
          <nav aria-label={ui.menu[lang]} className="my-auto py-6">
            {nav.map((n) => (
              <Link key={n.path} href={href(lang, n.path)} onClick={() => setOpen(false)} className="block border-b-2 border-milk/35 py-5 font-display text-[clamp(2rem,10vw,3.5rem)] leading-none">
                {n.label[lang]}
              </Link>
            ))}
          </nav>
          <div className="grid gap-3">
            <Link href={href(lang, "/reservation")} onClick={() => setOpen(false)} className="btn btn-dark">
              {ui.reserve[lang]}
            </Link>
            <a href={whatsappLink(ui.waHello[lang])} target="_blank" rel="noopener" className="btn btn-line">
              {ui.whatsapp[lang]}
            </a>
            <div className="flex items-center justify-between text-sm">
              <span>{contact.whatsapp}</span>
              <LangSwitch lang={lang} />
            </div>
          </div>
        </div>
      </Sheet>
    </>
  );
}
