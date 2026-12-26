import type { Metadata } from "next";
import { Photo } from "@/components/photo";
import { ReservationForm } from "@/components/reservation-form";
import { home } from "@/content/home";
import { photos } from "@/content/photos";
import { copy } from "@/content/reservation";
import { contact, ui } from "@/content/site";
import { toLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMeta(toLang((await params).lang), "/reservation", {
    title: copy.title,
    description: {
      en: "Reserve a table at Kopi & Kala in Senopati, Jakarta. Choose a date, time and party size, or book on WhatsApp.",
      id: "Reservasi meja di Kopi & Kala, Senopati, Jakarta. Pilih tanggal, jam, dan jumlah tamu, atau pesan lewat WhatsApp.",
    },
    photo: photos.corner,
  });
}

export default async function Reservation({ params }: Props) {
  const lang = toLang((await params).lang);
  return (
    <div className="grid lg:grid-cols-[5fr_7fr]">
      <aside className="relative bg-espresso text-cream lg:sticky lg:top-16 lg:h-[calc(100svh-4rem)]">
        <Photo photo={photos.corner} alt={home.rooms.items[2].alt[lang]} sizes="(min-width:1024px) 42vw, 100vw" priority className="!absolute inset-0" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(43_22_16/.95),rgb(43_22_16/.55))]" />
        <div className="relative flex h-full flex-col justify-end gap-8 px-gutter pt-24 pb-8">
          <div>
            <h1 className="text-title">{copy.title[lang]}</h1>
            <p className="mt-4 max-w-[44ch] text-lg">{copy.text[lang]}</p>
          </div>
          <dl className="hidden max-w-sm lg:block">
            {contact.hours.map((h) => (
              <div key={h.days.en} className="flex justify-between gap-6 border-t border-cream/40 py-2">
                <dt>{h.days[lang]}</dt>
                <dd>{typeof h.time === "string" ? h.time : h.time[lang]}</dd>
              </div>
            ))}
          </dl>
          <a href={whatsappLink(ui.waHello[lang])} target="_blank" rel="noopener" className="link self-start">
            {ui.whatsapp[lang]}
          </a>
        </div>
      </aside>
      <section className="px-gutter py-12 lg:px-16 lg:py-20">
        <ReservationForm lang={lang} />
      </section>
    </div>
  );
}
