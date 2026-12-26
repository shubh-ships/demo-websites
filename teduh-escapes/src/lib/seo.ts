import type { Metadata } from "next";
import { allowIndexing, siteUrl } from "./env";
import { href, type Lang, type Text } from "./i18n";
import imageLoader from "./image-loader";
import type { Photo } from "@/content/photos";
import { brand } from "@/content/site";

export function pageMeta(
  lang: Lang,
  path: string,
  { title, description, photo }: { title: Text; description: Text; photo: Photo },
): Metadata {
  const t = title[lang];
  const d = description[lang];
  const image = `${imageLoader({ src: photo.id, width: 1200, quality: 75 })}&h=630`;
  return {
    metadataBase: new URL(siteUrl),
    title: path === "/" ? t : `${t} | ${brand}`,
    description: d,
    alternates: {
      canonical: href(lang, path),
      languages: { en: href("en", path), id: href("id", path), "x-default": href("en", path) },
    },
    openGraph: {
      type: "website",
      siteName: brand,
      title: t,
      description: d,
      url: href(lang, path),
      locale: lang === "id" ? "id_ID" : "en_US",
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title: t, description: d, images: [image] },
    robots: { index: allowIndexing, follow: allowIndexing },
  };
}
