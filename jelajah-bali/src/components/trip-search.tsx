"use client";
import Link from "next/link";
import { useState } from "react";
import { destinations } from "@/content/destinations";
import { home } from "@/content/home";
import { findPackages, lengths, styles, type Filter } from "@/content/packages";
import { href, type Lang } from "@/lib/i18n";

/** The three questions, shared by the home page search and the packages page. */
export function FilterSelects({ lang, value, onChange }: { lang: Lang; value: Filter; onChange: (next: Filter) => void }) {
  const c = home.search;
  const rows = [
    { key: "destination", label: c.where[lang], any: c.anywhere[lang], options: destinations.map((d) => [d.slug, d.name]) },
    { key: "style", label: c.what[lang], any: c.anything[lang], options: styles.map((s) => [s.slug, s.name[lang]]) },
    { key: "length", label: c.long[lang], any: c.anyLength[lang], options: lengths.map((l) => [l.slug, l.name[lang]]) },
  ] as const;
  return rows.map((r) => (
    <label key={r.key} className="chevron relative block border-b border-ink/20 bg-[position:right_1rem_center] focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-ocean lg:border-r lg:border-b-0">
      <span className="pointer-events-none absolute top-3 left-5 text-sm text-muted">{r.label}</span>
      <select value={value[r.key]} onChange={(e) => onChange({ ...value, [r.key]: e.target.value })} className="h-18 w-full appearance-none bg-transparent px-5 pt-6 pr-10 text-lg font-semibold text-ink outline-none">
        <option value="">{r.any}</option>
        {r.options.map(([slug, name]) => (
          <option key={slug} value={slug}>
            {name}
          </option>
        ))}
      </select>
    </label>
  ));
}

export const toQuery = (f: Filter) => {
  const q = new URLSearchParams(Object.entries(f).filter(([, v]) => v));
  return q.size ? `?${q}` : "";
};

export function TripSearch({ lang }: { lang: Lang }) {
  const [filter, setFilter] = useState<Filter>({ destination: "", style: "", length: "" });
  const c = home.search;
  const n = findPackages(filter).length;
  return (
    <section aria-label={c.title[lang]} className="grid border-b border-ink/20 bg-paper lg:grid-cols-[1fr_1fr_1fr_auto]">
      <FilterSelects lang={lang} value={filter} onChange={setFilter} />
      <Link
        href={href(lang, n ? `/packages${toQuery(filter)}` : `/plan${filter.destination ? `?destination=${filter.destination}` : ""}`)}
        aria-live="polite"
        className="flex min-h-18 items-center justify-center bg-palm px-10 text-lg font-semibold text-paper transition-colors hover:bg-palm-dark"
      >
        {n ? `${c.show[lang]} ${n} ${n === 1 ? c.trip[lang] : c.trips[lang]}` : c.none[lang]}
      </Link>
    </section>
  );
}
