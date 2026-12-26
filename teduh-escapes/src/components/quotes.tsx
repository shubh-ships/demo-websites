"use client";
import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";
import { home } from "@/content/home";
import type { Lang } from "@/lib/i18n";

export function Quotes({ lang }: { lang: Lang }) {
  const [i, setI] = useState(0);
  const { items, title, note, show } = home.quotes;
  const q = items[i];
  return (
    <section className="grid gap-10 px-gutter py-section lg:grid-cols-[1fr_2fr] lg:gap-20" aria-labelledby="quotes-title">
      <div>
        <h2 id="quotes-title" className="text-sub">
          {title[lang]}
        </h2>
        <p className="mt-2 text-sm text-stone">{note[lang]}</p>
      </div>
      <div>
        <div className="min-h-[15rem] sm:min-h-[13rem] lg:min-h-[17rem]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <m.blockquote key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <p className="font-serif text-[clamp(1.75rem,1.2rem+2.2vw,3.25rem)] leading-[1.18]">{q.text[lang]}</p>
            </m.blockquote>
          </AnimatePresence>
        </div>
        <div className="mt-8 grid border-t border-charcoal/20 sm:grid-cols-3">
          {items.map((item, n) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={n === i}
              aria-label={`${show[lang]} ${item.name}`}
              onClick={() => setI(n)}
              className={`-mt-px border-t py-4 pr-4 text-left transition-colors ${n === i ? "border-charcoal" : "border-transparent text-stone hover:text-charcoal"}`}
            >
              <span className="block">{item.name}</span>
              <span className="block text-sm text-stone">{item.from[lang]}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
