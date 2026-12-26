"use client";
import { AnimatePresence, m } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { destinations } from "@/content/destinations";
import { home } from "@/content/home";
import { airport, landPath, MAP, place } from "@/lib/bali-map";
import { href, type Lang } from "@/lib/i18n";
import { Photo } from "./photo";

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export function IslandMap({ lang }: { lang: Lang }) {
  const [active, setActive] = useState(0);
  const d = destinations[active];
  const c = home.map;
  return (
    <section className="bg-beige pt-section lg:pb-section" aria-labelledby="map-title">
      <h2 id="map-title" className="px-gutter text-title">
        {c.title[lang]}
      </h2>
      <div className="mt-8 grid items-stretch gap-y-8 lg:mt-12 lg:grid-cols-[7fr_5fr] lg:gap-x-14 lg:px-gutter">
        <div className="self-center px-gutter lg:px-0">
          <div role="group" aria-label={c.label[lang]} className="relative" style={{ aspectRatio: `${MAP.width} / ${MAP.height}` }}>
            <svg viewBox={`0 0 ${MAP.width} ${MAP.height}`} aria-hidden className="absolute inset-0 size-full overflow-visible">
              <path d={landPath} fill="var(--color-palm)" />
              <circle cx={airport[0]} cy={airport[1]} r="7" fill="none" stroke="var(--color-paper)" strokeWidth="3" />
            </svg>
            {destinations.map((x, i) => {
              const [left, top] = place(x.at);
              const on = i === active;
              const flip = x.slug === "uluwatu" || x.slug === "canggu";
              return (
                <button
                  key={x.slug}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(i)}
                  className={`absolute flex min-h-11 items-center whitespace-nowrap ${
                    x.slug === "nusa-penida"
                      ? "-translate-x-1/2 -translate-y-[0.7rem] flex-col gap-1"
                      : `-translate-y-1/2 gap-2 ${flip ? "-translate-x-[calc(100%-0.7rem)] flex-row-reverse" : "-translate-x-[0.7rem]"}`
                  }`}
                  style={{ left: pct(left, MAP.width), top: pct(top, MAP.height) }}
                >
                  <span aria-hidden className={`block size-[1.4rem] shrink-0 rounded-full border-[3px] border-paper transition-colors ${on ? "bg-ocean" : "bg-palm"}`} />
                  <span className={`rounded-sm px-1.5 py-0.5 text-sm font-bold sm:text-lg ${on ? "bg-ocean text-paper" : "bg-paper text-ink"}`}>{x.name}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-4 text-sm text-ink/75">
            <span aria-hidden className="mr-2 inline-block size-3 rounded-full border-2 border-ink align-[-1px]" />
            {c.airport[lang]}. {c.note[lang]}.
          </p>
        </div>

        <div aria-live="polite" className="relative bg-paper">
          <AnimatePresence mode="wait" initial={false}>
            <m.div key={d.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="flex h-full flex-col">
              <Photo photo={d.cover} alt={d.coverAlt[lang]} sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[4/3] lg:min-h-80 lg:flex-1" />
              <div className="px-gutter py-7 lg:px-8">
                <h3 className="text-4xl">{d.name}</h3>
                <p className="read mt-2 min-h-[3.2em]">{d.line[lang]}</p>
                <Link href={href(lang, `/destinations#${d.slug}`)} className="link mt-2">
                  {c.read[lang]} {d.name}
                </Link>
              </div>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
