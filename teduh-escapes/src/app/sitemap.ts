import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/env";
import { href } from "@/lib/i18n";
import { routes } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: siteUrl + href("en", path),
    alternates: { languages: { en: siteUrl + href("en", path), id: siteUrl + href("id", path) } },
  }));
}
