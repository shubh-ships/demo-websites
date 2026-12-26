import Link from "next/link";
import { brand, contact, nav, ui } from "@/content/site";
import { villas } from "@/content/villas";
import { href, type Lang } from "@/lib/i18n";
import { whatsappLink } from "@/lib/whatsapp";
import { LangSwitch } from "./lang-switch";

const copy = {
  line: { en: "Come when the rain stops.", id: "Datanglah saat hujan reda." },
  visit: { en: "Find us", id: "Lokasi" },
  drive: { en: "35 minutes from Ngurah Rai airport", id: "35 menit dari Bandara Ngurah Rai" },
  explore: { en: "Explore", id: "Jelajahi" },
};

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="bg-canopy text-ivory">
      <div className="px-gutter pt-section pb-8">
        <p className="max-w-[12ch] font-serif text-title">{copy.line[lang]}</p>
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:mt-24 lg:grid-cols-[2fr_1fr_1fr_1.4fr]">
          <address className="not-italic">
            <h2 className="mb-3 text-xl">{copy.visit[lang]}</h2>
            <p className="max-w-[26ch]">{contact.address[lang]}</p>
            <p className="mt-2 text-ivory/75">{copy.drive[lang]}</p>
          </address>
          <nav aria-label={copy.explore[lang]}>
            <h2 className="mb-1 text-xl">{copy.explore[lang]}</h2>
            {nav.map((n) => (
              <Link key={n.path} href={href(lang, n.path)} className="flex min-h-10 items-center hover:underline">
                {n.label[lang]}
              </Link>
            ))}
          </nav>
          <nav aria-label={nav[0].label[lang]}>
            <h2 className="mb-1 text-xl">{nav[0].label[lang]}</h2>
            {villas.map((v) => (
              <Link key={v.slug} href={href(lang, `/villas#${v.slug}`)} className="flex min-h-10 items-center hover:underline">
                {v.name[lang]}
              </Link>
            ))}
          </nav>
          <div>
            <h2 className="mb-3 text-xl">{ui.book[lang]}</h2>
            <p>{contact.phone}</p>
            <p>{contact.whatsapp} (WhatsApp)</p>
            <p className="break-all">{contact.email}</p>
            <a href={whatsappLink(ui.waHello[lang])} target="_blank" rel="noopener" className="link mt-3">
              {ui.whatsapp[lang]}
            </a>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-ivory/20 pt-5 text-sm text-ivory/80">
          <p>
            © 2026 {brand}. {ui.demo[lang]}
          </p>
          <LangSwitch lang={lang} />
        </div>
      </div>
    </footer>
  );
}
