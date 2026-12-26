import Link from "next/link";
import { contact, ui } from "@/content/site";
import { href, type Lang } from "@/lib/i18n";
import { whatsappLink } from "@/lib/whatsapp";
import { LangSwitch } from "./lang-switch";

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="overflow-hidden bg-espresso text-cream">
      <div className="grid gap-10 px-gutter pt-16 pb-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.3fr_1fr]">
        <div>
          <h2 className="mb-3 text-sub">{ui.hours[lang]}</h2>
          <dl className="max-w-xs">
            {contact.hours.map((h) => (
              <div key={h.days.en} className="flex justify-between gap-6 py-1">
                <dt>{h.days[lang]}</dt>
                <dd className="tabular-nums">{typeof h.time === "string" ? h.time : h.time[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>
        <address className="not-italic">
          <h2 className="mb-3 text-sub">{ui.find[lang]}</h2>
          <p className="max-w-[28ch]">{contact.address}</p>
          <p className="mt-3">{contact.phone}</p>
          <p>{contact.email}</p>
        </address>
        <div className="flex flex-col items-start gap-3">
          <Link href={href(lang, "/reservation")} className="btn btn-terra">
            {ui.reserve[lang]}
          </Link>
          <a href={whatsappLink(ui.waHello[lang])} target="_blank" rel="noopener" className="link">
            {ui.whatsapp[lang]}
          </a>
          <LangSwitch lang={lang} />
        </div>
      </div>
      <p className="px-gutter pb-6 text-sm">© 2026 Kopi & Kala. {ui.demo[lang]}</p>
      <p aria-hidden className="-mb-[0.18em] px-gutter font-display text-[15.6vw] leading-none tracking-[-0.045em] whitespace-nowrap text-terra select-none">
        Kopi & Kala
      </p>
    </footer>
  );
}
