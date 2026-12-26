"use client";
import { AnimatePresence, m } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { signatures } from "@/content/menu";
import { idr } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { Photo } from "./photo";

const longest = Math.max(...signatures.map((s) => s.minutes));

/** Each bar is as long as the dish takes to make. Opening a row shows the dish. */
export function Signatures({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ol className="mt-10 lg:mt-14">
      {signatures.map(({ dish, minutes, time, how }, i) => {
        const isOpen = open === i;
        return (
          <li key={dish.slug} className="border-t-2 border-milk/40">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`sig-${dish.slug}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="relative flex w-full items-center gap-4 px-gutter py-5 text-left lg:py-7"
              >
                <span aria-hidden className="absolute inset-y-0 left-0 bg-terra-deep" style={{ width: `${(minutes / longest) * 100}%` }} />
                <span className="relative flex-1 text-[clamp(1.35rem,0.7rem+2.7vw,3.4rem)] leading-tight">
                  {dish.name}
                  <span className="mt-1 block font-sans text-base font-bold tracking-normal lg:hidden">{time[lang]}</span>
                </span>
                <span className="relative hidden font-sans text-xl font-bold tracking-normal lg:block">{time[lang]}</span>
                {isOpen ? <Minus aria-hidden className="relative shrink-0" strokeWidth={3} /> : <Plus aria-hidden className="relative shrink-0" strokeWidth={3} />}
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  id={`sig-${dish.slug}`}
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid bg-espresso text-cream lg:grid-cols-[7fr_5fr]">
                    <Photo photo={dish.photo} alt={dish.name} sizes="(min-width:1024px) 58vw, 100vw" className="aspect-[5/4] lg:aspect-[16/9]" />
                    <div className="flex flex-col justify-end gap-4 px-gutter py-8 lg:py-12">
                      <p className="text-xl leading-snug lg:text-2xl">{how[lang]}</p>
                      <p className="max-w-[42ch] opacity-85">{dish.text[lang]}</p>
                      <p className="font-display text-sub">{idr(dish.price)}</p>
                    </div>
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ol>
  );
}
