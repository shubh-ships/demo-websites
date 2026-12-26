import type { Lang } from "./i18n";

const locale = (lang: Lang) => (lang === "id" ? "id-ID" : "en-GB");

/** 4500000 -> "Rp 4.500.000" (Indonesian grouping in both languages). */
export const idr = (amount: number) => `Rp\u00a0${new Intl.NumberFormat("id-ID").format(amount)}`;

/** Local calendar date as yyyy-mm-dd, the format date inputs use. */
export const isoDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const longDate = (iso: string, lang: Lang) =>
  new Intl.DateTimeFormat(locale(lang), { weekday: "short", day: "numeric", month: "long", year: "numeric" }).format(
    new Date(`${iso}T00:00:00`),
  );

export const nightsBetween = (from: string, to: string) =>
  Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
