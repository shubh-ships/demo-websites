export const langs = ["en", "id"] as const;
export type Lang = (typeof langs)[number];

/** A piece of text in both languages. Every visible string in the site is one of these. */
export type Text = Record<Lang, string>;

export const toLang = (value: string): Lang => (value === "id" ? "id" : "en");

/** Build a link for a language: "/x" in English, "/id/x" in Indonesian. */
export const href = (lang: Lang, path: string) =>
  lang === "en" ? path : path === "/" ? "/id" : `/id${path}`;

/** Remove the language prefix from a pathname. */
export const stripLang = (pathname: string) => pathname.replace(/^\/(en|id)(?=\/|$)/, "") || "/";
