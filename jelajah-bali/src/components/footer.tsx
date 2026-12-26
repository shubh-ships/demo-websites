import Link from "next/link";
import { destinations } from "@/content/destinations";
import { brand, contact, nav, ui } from "@/content/site";
import { href, type Lang } from "@/lib/i18n";
import { whatsappLink } from "@/lib/whatsapp";
import { LangSwitch } from "./lang-switch";

const copy = {
  desk: { en: "Travel desk", id: "Kantor kami" },
  hours: { en: "Every day, 8 am to 8 pm (WITA)", id: "Setiap hari, 08.00 sampai 20.00 WITA" },
  contents: { en: "Contents", id: "Isi" },
};

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="on-dark bg-palm-dark text-paper">
      <div className="grid gap-10 px-gutter py-16 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
        <address className="not-italic">
          <h2 className="text-sub">{copy.desk[lang]}</h2>
          <div className="read mt-3">
            <p className="max-w-[28ch]">{contact.address}</p>
            <p className="mt-2">{copy.hours[lang]}</p>
            <p className="mt-2">{contact.phone}</p>
            <p>{contact.email}</p>
          </div>
          <a href={whatsappLink(ui.waHello[lang])} target="_blank" rel="noopener" className="btn btn-paper mt-5">
            {ui.whatsapp[lang]}
          </a>
        </address>
        <nav aria-label={copy.contents[lang]}>
          <h2 className="text-sub">{copy.contents[lang]}</h2>
          <div className="read mt-2">
            {[...nav, { path: "/plan", label: ui.plan }].map((n) => (
              <Link key={n.path} href={href(lang, n.path)} className="flex min-h-10 items-center hover:underline">
                {n.label[lang]}
              </Link>
            ))}
          </div>
        </nav>
        <nav aria-label={nav[0].label[lang]}>
          <h2 className="text-sub">{nav[0].label[lang]}</h2>
          <div className="read mt-2">
            {destinations.map((d) => (
              <Link key={d.slug} href={href(lang, `/destinations#${d.slug}`)} className="flex min-h-10 items-center hover:underline">
                {d.name}
              </Link>
            ))}
          </div>
        </nav>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-paper/25 px-gutter py-4 text-sm">
        <p>
          © 2026 {brand}. {ui.demo[lang]}
        </p>
        <LangSwitch lang={lang} />
      </div>
    </footer>
  );
}
