"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { destination } from "@/content/destinations";
import { findPackages, packages, type Filter } from "@/content/packages";
import { dayCount, ui } from "@/content/site";
import { idr } from "@/lib/format";
import { href, type Lang } from "@/lib/i18n";
import { Photo } from "./photo";
import { FilterSelects, toQuery } from "./trip-search";

const copy = {
  highlights: { en: "Highlights", id: "Yang menarik" },
  included: { en: "Included", id: "Termasuk" },
  destination: { en: "Destination", id: "Destinasi" },
  duration: { en: "Duration", id: "Durasi" },
  night: { en: "night", id: "malam" },
  nights: { en: "nights", id: "malam" },
  showing: { en: "Showing {n} of {t} trips", id: "Menampilkan {n} dari {t} perjalanan" },
  clear: { en: "Clear filters", id: "Hapus filter" },
  empty: { en: "No ready-made trip fits that", id: "Belum ada paket yang cocok" },
  emptyText: { en: "Clear a filter, or tell us what you want and we will write the trip.", id: "Hapus satu filter, atau ceritakan keinginan Anda dan kami buatkan perjalanannya." },
};
const none: Filter = { destination: "", style: "", length: "" };

export function PackageList({ lang }: { lang: Lang }) {
  const [filter, setFilter] = useState(none);

  // Searches from the home page arrive in the address: /packages?destination=ubud&length=short
  useEffect(() => {
    const read = () => {
      const q = new URLSearchParams(window.location.search);
      setFilter({ destination: q.get("destination") ?? "", style: q.get("style") ?? "", length: q.get("length") ?? "" });
    };
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);

  const update = (next: Filter) => {
    setFilter(next);
    window.history.replaceState(null, "", window.location.pathname + toQuery(next));
  };
  const list = findPackages(filter);
  const filtered = Object.values(filter).some(Boolean);

  return (
    <>
      <div className="grid border-y border-ink/20 lg:grid-cols-3">
        <FilterSelects lang={lang} value={filter} onChange={update} />
      </div>
      <div className="flex min-h-14 items-center justify-between gap-4 px-gutter pt-4">
        <p role="status">{copy.showing[lang].replace("{n}", String(list.length)).replace("{t}", String(packages.length))}</p>
        {filtered && (
          <button type="button" onClick={() => update(none)} className="link">
            {copy.clear[lang]}
          </button>
        )}
      </div>

      {!list.length && (
        <div className="px-gutter py-20">
          <h2 className="text-title">{copy.empty[lang]}</h2>
          <p className="read mt-4 max-w-[46ch]">{copy.emptyText[lang]}</p>
          <Link href={href(lang, "/plan")} className="btn btn-palm mt-6">
            {ui.plan[lang]}
          </Link>
        </div>
      )}

      <div className="px-gutter pb-section">
        {list.map((p, i) => (
          <article key={p.slug} id={p.slug} aria-labelledby={`${p.slug}-t`} className="grid scroll-mt-20 gap-x-12 gap-y-6 border-t border-ink/25 py-10 first:border-t-0 lg:grid-cols-12 lg:py-16">
            <Photo
              photo={p.photo}
              alt={p.alt[lang]}
              priority={i === 0}
              sizes="(min-width:1024px) 48vw, 100vw"
              className={`-mx-gutter aspect-[4/3] lg:mx-0 lg:aspect-auto lg:min-h-[34rem] ${i % 2 ? "lg:order-2 lg:col-span-5" : "lg:col-span-6"}`}
            />
            <div className={i % 2 ? "lg:col-span-7" : "lg:col-span-6"}>
              <h2 id={`${p.slug}-t`} className="text-title">
                {p.title[lang]}
              </h2>
              <p className="read mt-4 max-w-[52ch]">{p.text[lang]}</p>
              <dl className="mt-6 grid grid-cols-2 gap-6 border-y border-ink/25 py-4">
                <div>
                  <dt className="text-sm text-muted">{copy.duration[lang]}</dt>
                  <dd className="font-semibold">
                    {dayCount(p.days, lang)}
                    {p.nights > 0 && `, ${p.nights} ${p.nights === 1 ? copy.night[lang] : copy.nights[lang]}`}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-muted">{copy.destination[lang]}</dt>
                  <dd className="font-semibold">{p.destinations.map((s) => destination(s)!.name).join(", ")}</dd>
                </div>
              </dl>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-lg tracking-tight">{copy.highlights[lang]}</h3>
                  <ul className="read mt-1 !text-[1.0625rem]">
                    {p.highlights.map((h) => (
                      <li key={h.en} className="border-b border-ink/12 py-1.5">
                        {h[lang]}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg tracking-tight">{copy.included[lang]}</h3>
                  <ul className="read mt-1 !text-[1.0625rem]">
                    {p.included.map((h) => (
                      <li key={h.en} className="border-b border-ink/12 py-1.5">
                        {h[lang]}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <p>
                  <span className="block text-3xl font-bold tracking-[-0.04em]">{idr(p.price)}</span>
                  <span className="text-muted">{ui.person[lang]}</span>
                </p>
                <Link href={href(lang, `/plan?package=${p.slug}`)} aria-label={`${ui.enquire[lang]}: ${p.title[lang]}`} className="btn btn-palm w-full sm:w-auto">
                  {ui.enquire[lang]}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
