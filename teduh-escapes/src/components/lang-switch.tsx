"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { href, langs, stripLang, type Lang } from "@/lib/i18n";

const names = { en: "English", id: "Bahasa Indonesia" };

/** Links to the same page in the other language, so every page is shareable in both. */
export function LangSwitch({ lang, className = "" }: { lang: Lang; className?: string }) {
  const path = stripLang(usePathname());
  return (
    <div className={`flex items-center ${className}`} role="group" aria-label="Language / Bahasa">
      {langs.map((l) => (
        <Link
          key={l}
          href={href(l, path)}
          hrefLang={l}
          lang={l}
          scroll={false}
          aria-label={names[l]}
          aria-current={l === lang ? "true" : undefined}
          className="grid min-h-11 min-w-9 place-items-center text-sm underline-offset-4 opacity-65 hover:opacity-100 aria-[current=true]:font-semibold aria-[current=true]:underline aria-[current=true]:opacity-100"
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
