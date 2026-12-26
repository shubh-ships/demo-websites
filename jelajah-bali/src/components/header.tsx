"use client";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { destinations } from "@/content/destinations";
import { brand, contact, nav, ui } from "@/content/site";
import { href, stripLang, type Lang } from "@/lib/i18n";
import { whatsappLink } from "@/lib/whatsapp";
import { LangSwitch } from "./lang-switch";
import { Sheet } from "./sheet";

export function Header({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const path = stripLang(usePathname());
  const close = () => setOpen(false);
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ink/15 bg-paper">
        <div className="flex h-16 items-center gap-7 px-gutter">
          <Link href={href(lang, "/")} aria-label={ui.home[lang]} className="mr-auto flex min-h-11 items-center text-[1.35rem] font-extrabold tracking-[-0.05em] text-palm">
            {brand}
          </Link>
          <nav aria-label={ui.menu[lang]} className="hidden gap-7 lg:flex">
            {nav.map((n) => (
              <Link key={n.path} href={href(lang, n.path)} aria-current={path === n.path ? "page" : undefined} className="flex min-h-11 items-center font-medium underline-offset-8 hover:underline aria-[current=page]:underline">
                {n.label[lang]}
              </Link>
            ))}
          </nav>
          <LangSwitch lang={lang} className="hidden sm:flex" />
          <Link href={href(lang, "/plan")} className="btn btn-palm !min-h-11 !px-5 text-sm sm:text-base">
            {ui.plan[lang]}
          </Link>
          <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={ui.menu[lang]} className="-mr-3 -ml-4 grid size-12 place-items-center lg:hidden">
            <Menu aria-hidden />
          </button>
        </div>
      </header>
      <Sheet open={open} onClose={close} label={ui.menu[lang]} className="on-dark bg-ocean text-paper">
        <div className="flex min-h-full flex-col px-gutter pb-6">
          <div className="flex h-16 items-center justify-between">
            <span className="text-[1.35rem] font-extrabold tracking-[-0.05em]">{brand}</span>
            <button type="button" onClick={close} aria-label={ui.close[lang]} className="-mr-3 grid size-12 place-items-center">
              <X aria-hidden />
            </button>
          </div>
          <nav aria-label={ui.menu[lang]} className="flex-1 pt-6">
            {nav.map((n) => (
              <div key={n.path}>
                <Link href={href(lang, n.path)} onClick={close} className="flex min-h-14 items-center text-4xl font-bold tracking-[-0.04em]">
                  {n.label[lang]}
                </Link>
                {n.path === "/destinations" && (
                  <div className="read mb-3 flex flex-wrap gap-x-5">
                    {destinations.map((d) => (
                      <Link key={d.slug} href={href(lang, `/destinations#${d.slug}`)} onClick={close} className="flex min-h-11 items-center">
                        {d.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="grid gap-3 pt-8">
            <Link href={href(lang, "/plan")} onClick={close} className="btn btn-paper">
              {ui.plan[lang]}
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
