"use client";
import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";
import { categories, dishes, type Category } from "@/content/menu";
import { idr } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { Photo } from "./photo";

/** Home page menu: pick a category, then point at or tap a dish to see it. */
export function MenuPeek({ lang, label }: { lang: Lang; label: string }) {
  const [category, setCategory] = useState<Category>("traditional");
  const list = dishes.filter((d) => d.category === category);
  const [slug, setSlug] = useState("nasi-campur");
  const active = list.find((d) => d.slug === slug) ?? list[0];

  return (
    <div className="mt-8 lg:mt-12">
      <div role="group" aria-label={label} className="no-scrollbar flex gap-2 overflow-x-auto px-gutter pb-1 lg:flex-wrap">
        {categories.map((c) => (
          <button
            key={c.slug}
            type="button"
            aria-pressed={c.slug === category}
            onClick={() => setCategory(c.slug)}
            className="min-h-12 shrink-0 border-2 border-cream px-4 font-bold transition-colors hover:bg-roast aria-pressed:bg-cream aria-pressed:text-espresso"
          >
            {c.name[lang]}
          </button>
        ))}
      </div>
      <div className="mt-6 grid lg:mt-10 lg:grid-cols-[1fr_1fr] lg:gap-12 lg:pr-gutter">
        <div className="sticky top-16 z-10 aspect-[16/10] overflow-hidden lg:aspect-auto lg:relative lg:min-h-[36rem]">
          <AnimatePresence initial={false}>
            <m.div key={active.slug} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <Photo photo={active.photo} alt={active.name} sizes="(min-width:1024px) 50vw, 100vw" className="h-full w-full" />
            </m.div>
          </AnimatePresence>
        </div>
        <ul className="px-gutter pt-2 lg:px-0 lg:pt-0">
          {list.map((d) => (
            <li key={d.slug} className="border-b-2 border-cream/25">
              <button
                type="button"
                aria-pressed={d.slug === active.slug}
                onClick={() => setSlug(d.slug)}
                onMouseEnter={() => setSlug(d.slug)}
                onFocus={() => setSlug(d.slug)}
                className="block w-full py-4 text-left lg:py-5"
              >
                <span className="flex items-baseline justify-between gap-4">
                  <span className={`font-display text-sub transition-colors ${d.slug === active.slug ? "text-[#f0906f]" : ""}`}>{d.name}</span>
                  <span className="shrink-0 font-bold tabular-nums">{idr(d.price)}</span>
                </span>
                <span className="mt-1 block max-w-[50ch] opacity-85">{d.text[lang]}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
