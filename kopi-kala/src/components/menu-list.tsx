"use client";
import { AnimatePresence, m } from "framer-motion";
import { Flame, Leaf } from "lucide-react";
import { useRef, useState } from "react";
import { categories, dishes, type Category, type Dish } from "@/content/menu";
import { idr } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { Photo } from "./photo";

const copy = {
  all: { en: "Everything", id: "Semua" },
  filter: { en: "Show dishes", id: "Tampilkan hidangan" },
  veg: { en: "Vegetarian only", id: "Hanya vegetarian" },
  vegTag: { en: "Vegetarian", id: "Vegetarian" },
  spicy: { en: "Spicy", id: "Pedas" },
  none: { en: "No vegetarian dishes in this section yet.", id: "Belum ada hidangan vegetarian di bagian ini." },
  reset: { en: "Show all dishes here", id: "Tampilkan semua hidangan di sini" },
};

function Tags({ d, lang }: { d: Dish; lang: Lang }) {
  if (!d.veg && !d.spicy) return null;
  return (
    <p className="mt-2 flex gap-4 text-sm font-bold text-terra-deep">
      {d.spicy && (
        <span className="flex items-center gap-1">
          <Flame aria-hidden className="size-4" /> {copy.spicy[lang]}
        </span>
      )}
      {d.veg && (
        <span className="flex items-center gap-1">
          <Leaf aria-hidden className="size-4" /> {copy.vegTag[lang]}
        </span>
      )}
    </p>
  );
}

export function MenuList({ lang }: { lang: Lang }) {
  const [category, setCategory] = useState<Category | "all">("all");
  const [veg, setVeg] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  /** Picking a section far down the page brings its first dish into view. */
  const pick = (next: Category | "all") => {
    setCategory(next);
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView({ block: "start", behavior: "instant" });
  };
  const shown = categories.filter((c) => category === "all" || c.slug === category);
  const tab = "min-h-12 shrink-0 px-4 font-bold whitespace-nowrap transition-colors hover:bg-milk aria-pressed:bg-espresso aria-pressed:text-cream";

  return (
    <>
      <div className="sticky top-16 z-30 border-b-2 border-espresso bg-cream">
        <div role="group" aria-label={copy.filter[lang]} className="no-scrollbar flex items-center overflow-x-auto px-gutter py-2">
          <button type="button" aria-pressed={category === "all"} onClick={() => pick("all")} className={tab}>
            {copy.all[lang]}
          </button>
          {categories.map((c) => (
            <button key={c.slug} type="button" aria-pressed={category === c.slug} onClick={() => pick(c.slug)} className={tab}>
              {c.name[lang]}
            </button>
          ))}
          <label className="ml-4 flex min-h-12 shrink-0 cursor-pointer items-center gap-3 border-l-2 border-espresso/25 pl-6 font-bold lg:ml-auto">
            <input type="checkbox" checked={veg} onChange={(e) => setVeg(e.target.checked)} className="size-5 accent-terra" />
            {copy.veg[lang]}
          </label>
        </div>
      </div>

      <div ref={top} aria-live="polite" className="scroll-mt-32">
        {shown.map((c) => {
          const list = dishes.filter((d) => d.category === c.slug && (!veg || d.veg));
          if (!list.length && category === "all") return null;
          const [first, ...rest] = list;
          return (
            <section key={c.slug} aria-labelledby={`cat-${c.slug}`} className="px-gutter pt-14 lg:pt-24">
              <h2 id={`cat-${c.slug}`} className="text-title">
                {c.name[lang]}
              </h2>
              {!first ? (
                <div className="py-10">
                  <p className="text-lg">{copy.none[lang]}</p>
                  <button type="button" onClick={() => setVeg(false)} className="link">
                    {copy.reset[lang]}
                  </button>
                </div>
              ) : (
                <div className="mt-6 grid gap-x-12 lg:mt-10 lg:grid-cols-[6fr_5fr]">
                  <article className="-mx-gutter lg:mx-0">
                    <Photo photo={first.photo} alt={first.name} sizes="(min-width:1024px) 52vw, 100vw" className="aspect-[4/3]" />
                    <div className="px-gutter pt-4 pb-8 lg:px-0">
                      <h3 className="flex items-baseline justify-between gap-4 text-sub lg:text-[2.4rem]">
                        {first.name}
                        <span className="shrink-0 font-sans text-xl font-bold tracking-normal tabular-nums">{idr(first.price)}</span>
                      </h3>
                      <p className="mt-2 max-w-[52ch]">{first.text[lang]}</p>
                      <Tags d={first} lang={lang} />
                    </div>
                  </article>
                  <ul>
                    <AnimatePresence initial={false}>
                      {rest.map((d) => (
                        <m.li key={d.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-[1fr_7.5rem] gap-5 border-t-2 border-espresso py-5 sm:grid-cols-[1fr_11rem]">
                          <div>
                            <h3 className="text-[1.3rem] leading-tight">{d.name}</h3>
                            <p className="mt-2 max-w-[44ch]">{d.text[lang]}</p>
                            <Tags d={d} lang={lang} />
                            <p className="mt-3 font-bold tabular-nums">{idr(d.price)}</p>
                          </div>
                          <Photo photo={d.photo} alt={d.name} sizes="(min-width:640px) 11rem, 7.5rem" className="aspect-square" />
                        </m.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}
