"use client";
import { AnimatePresence, m } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { home } from "@/content/home";
import { ui } from "@/content/site";
import { villas } from "@/content/villas";
import { idr } from "@/lib/format";
import { href, type Lang } from "@/lib/i18n";
import { Photo } from "./photo";

/** Desktop: a list of names that changes the large photo. Phone: a row of tall photos to swipe. */
export function VillaIndex({ lang }: { lang: Lang }) {
  const [active, setActive] = useState(0);
  const villa = villas[active];
  const copy = home.villas;

  return (
    <section className="bg-canopy py-section text-ivory" aria-labelledby="villas-title">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3 px-gutter">
        <h2 id="villas-title" className="text-title">
          {copy.title[lang]}
        </h2>
        <Link href={href(lang, "/villas")} className="link">
          {copy.all[lang]}
        </Link>
      </div>

      <ul className="no-scrollbar mt-9 flex snap-x snap-mandatory scroll-px-gutter gap-4 overflow-x-auto px-gutter lg:hidden">
        {villas.map((v) => (
          <li key={v.slug} className="w-[78vw] max-w-sm shrink-0 snap-start">
            <Link href={href(lang, `/villas#${v.slug}`)} className="block">
              <Photo photo={v.cover} alt={v.gallery[0].alt[lang]} sizes="78vw" className="aspect-[4/5]" />
              <h3 className="mt-4 text-3xl">{v.name[lang]}</h3>
              <p className="mt-1 text-ivory/80">{v.line[lang]}</p>
              <p className="mt-3">
                {idr(v.price)} <span className="text-ivory/70">{ui.perNight[lang]}</span>
              </p>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-14 hidden grid-cols-[5fr_7fr] gap-16 pl-gutter lg:grid">
        <div className="flex flex-col justify-between">
          <ul>
            {villas.map((v, i) => (
              <li key={v.slug} className="border-b border-ivory/20">
                <button
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`flex w-full items-baseline justify-between gap-4 py-5 text-left transition-opacity duration-300 ${i === active ? "" : "opacity-55 hover:opacity-100"}`}
                >
                  <span className="font-serif text-[clamp(2rem,3.2vw,3.4rem)] leading-none">{v.name[lang]}</span>
                  <span className="shrink-0 tabular-nums">{v.size} m²</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-12 min-h-44" aria-live="polite">
            <p className="max-w-[34ch] font-serif text-2xl leading-snug">{villa.line[lang]}</p>
            <p className="mt-4">
              {idr(villa.price)} <span className="text-ivory/70">{ui.perNight[lang]}</span>
            </p>
            <Link href={href(lang, `/villas#${villa.slug}`)} className="link mt-2">
              {copy.view[lang]}
            </Link>
          </div>
        </div>
        <div className="relative aspect-[7/6] max-h-[84vh] w-full overflow-hidden">
          <AnimatePresence initial={false}>
            <m.div
              key={villa.slug}
              className="absolute inset-0"
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              animate={{ clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0.99 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <Photo photo={villa.cover} alt={villa.name[lang]} sizes="58vw" className="h-full w-full" />
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
