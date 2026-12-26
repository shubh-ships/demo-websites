import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/hero";
import { Photo } from "@/components/photo";
import { experiences } from "@/content/experiences";
import { photos } from "@/content/photos";
import { ui } from "@/content/site";
import { href, toLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

type Props = { params: Promise<{ lang: string }> };

const copy = {
  title: { en: "Experiences", id: "Pengalaman" },
  text: { en: "Everything here is optional. Decide over breakfast, or don't decide.", id: "Semua di sini tidak wajib. Putuskan saat sarapan, atau tidak usah diputuskan." },
  alt: { en: "Balinese dancer performing Legong by torchlight", id: "Penari Bali membawakan Legong di bawah cahaya obor" },
  ask: { en: "Ask about", id: "Tanyakan" },
  end: { en: "Stay long enough to try two", id: "Menginaplah cukup lama untuk mencoba dua" },
  wa: { en: "Hello Teduh Escapes, please tell me more about:", id: "Halo Teduh Escapes, tolong ceritakan lebih banyak tentang:" },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMeta(toLang((await params).lang), "/experiences", {
    title: { en: "Spa, private dining and Balinese culture", id: "Spa, makan malam pribadi, dan budaya Bali" },
    description: {
      en: "Boreh rituals, a forty-metre infinity pool, dinner for two on the cliff, Legong evenings and rice terrace walks.",
      id: "Ritual boreh, kolam tanpa batas empat puluh meter, makan malam berdua di tebing, malam Legong, dan jalan pagi di sawah.",
    },
    photo: photos.dance,
  });
}

export default async function Experiences({ params }: Props) {
  const lang = toLang((await params).lang);
  return (
    <>
      <Hero short photo={photos.dance} alt={copy.alt[lang]} title={copy.title[lang]}>
        <p className="mt-5 max-w-[46ch] text-lg">{copy.text[lang]}</p>
      </Hero>
      {experiences.map((x, i) => {
        const flip = i % 2 === 1;
        return (
          <section key={x.slug} id={x.slug} aria-labelledby={`${x.slug}-title`} className={`scroll-mt-20 py-16 lg:py-section ${i === 2 ? "bg-canopy text-ivory" : ""}`}>
            <div className={`grid gap-10 lg:gap-20 ${flip ? "lg:grid-cols-[5fr_7fr]" : "lg:grid-cols-[7fr_5fr]"}`}>
              <Photo
                photo={x.photo}
                alt={x.alt[lang]}
                sizes="(min-width:1024px) 58vw, 100vw"
                className={`aspect-[5/4] lg:aspect-auto lg:min-h-[44rem] ${flip ? "lg:order-2" : ""}`}
              />
              <div className={`flex flex-col justify-end px-gutter ${flip ? "lg:pr-0" : "lg:pl-0"}`}>
                {x.second && (
                  <Photo photo={x.second.photo} alt={x.second.alt[lang]} sizes="20vw" className="mb-auto hidden aspect-[4/5] w-3/5 lg:block" />
                )}
                <h2 id={`${x.slug}-title`} className="text-title lg:mt-12">
                  {x.title[lang]}
                </h2>
                <p className="mt-5 max-w-[52ch] text-lg">{x.text[lang]}</p>
                <dl className="mt-8">
                  {x.details.map((d) => (
                    <div key={d.label.en} className="flex justify-between gap-6 border-t border-current/25 py-3">
                      <dt>{d.label[lang]}</dt>
                      <dd className="shrink-0 text-right">{d.value[lang]}</dd>
                    </div>
                  ))}
                </dl>
                <a href={whatsappLink(`${copy.wa[lang]} ${x.title[lang]}`)} target="_blank" rel="noopener" className="link self-start">
                  {copy.ask[lang]} {x.title[lang].charAt(0).toLowerCase() + x.title[lang].slice(1)}
                </a>
              </div>
            </div>
          </section>
        );
      })}
      <section className="flex flex-col items-start gap-8 bg-sand px-gutter py-section lg:flex-row lg:items-end lg:justify-between">
        <h2 className="max-w-[14ch] text-title">{copy.end[lang]}</h2>
        <Link href={href(lang, "/booking")} className="btn btn-leaf">
          {ui.book[lang]}
        </Link>
      </section>
    </>
  );
}
