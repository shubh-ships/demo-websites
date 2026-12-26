import type { Metadata } from "next";
import Link from "next/link";
import { Gallery } from "@/components/gallery";
import { Photo } from "@/components/photo";
import { destinations } from "@/content/destinations";
import { findPackages } from "@/content/packages";
import { photos } from "@/content/photos";
import { ui } from "@/content/site";
import { href, toLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

const copy = {
  title: { en: "Destinations", id: "Destinasi" },
  text: { en: "Bali is 140 kilometres wide and takes all day to cross. Choose two places, not five.", id: "Lebar Bali 140 kilometer dan butuh seharian untuk menyeberanginya. Pilih dua tempat, jangan lima." },
  trips: { en: "Trips to", id: "Paket ke" },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMeta(toLang((await params).lang), "/destinations", {
    title: { en: "Where to go in Bali", id: "Destinasi di Bali" },
    description: {
      en: "Honest guides to Ubud, Uluwatu, Nusa Penida, Kintamani and Canggu: travel times, best months and what not to miss.",
      id: "Panduan jujur untuk Ubud, Uluwatu, Nusa Penida, Kintamani, dan Canggu: waktu tempuh, bulan terbaik, dan yang jangan dilewatkan.",
    },
    photo: photos.kelingking,
  });
}

export default async function Destinations({ params }: Props) {
  const lang = toLang((await params).lang);
  return (
    <>
      <section className="grid gap-6 px-gutter pt-12 pb-8 lg:grid-cols-[1fr_auto] lg:items-end lg:pt-20">
        <h1 className="text-[clamp(3rem,12.5vw,13rem)] leading-[0.85] font-extrabold tracking-[-0.07em] text-palm">{copy.title[lang]}</h1>
        <p className="read max-w-[34ch] lg:pb-2">{copy.text[lang]}</p>
      </section>
      <nav aria-label={copy.title[lang]} className="no-scrollbar sticky top-16 z-30 flex overflow-x-auto border-y border-ink/20 bg-paper px-gutter">
        {destinations.map((d) => (
          <a key={d.slug} href={`#${d.slug}`} className="mr-7 flex min-h-12 shrink-0 items-center font-semibold hover:text-ocean">
            {d.name}
          </a>
        ))}
      </nav>

      {destinations.map((d, i) => (
        <article key={d.slug} id={d.slug} aria-labelledby={`${d.slug}-t`} className="scroll-mt-28">
          <div className="on-dark relative flex min-h-[72svh] items-end bg-ink text-paper lg:min-h-[88svh]">
            <Photo photo={d.cover} alt={d.coverAlt[lang]} sizes="100vw" priority={i === 0} className="!absolute inset-0" />
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(8_25_24/.82),rgb(8_25_24/.05)_60%)]" />
            <div className="relative px-gutter pb-8 lg:pb-12">
              <h2 id={`${d.slug}-t`} className="text-[clamp(3.2rem,11vw,11rem)] leading-[0.85] tracking-[-0.065em]">
                {d.name}
              </h2>
              <p className="mt-5 max-w-[30ch] font-read text-[clamp(1.4rem,1.1rem+1.2vw,2.1rem)] leading-tight">{d.line[lang]}</p>
            </div>
          </div>
          <div className="grid gap-x-14 gap-y-10 px-gutter py-12 lg:grid-cols-12 lg:py-24">
            <div className="lg:col-span-7">
              <div className="read space-y-5 lg:columns-2 lg:gap-10 lg:space-y-0 [&>p+p]:lg:mt-5">
                {d.body.map((b) => (
                  <p key={b.en}>{b[lang]}</p>
                ))}
              </div>
              <dl className="mt-10 grid grid-cols-2 border-t border-ink">
                {d.facts.map((f) => (
                  <div key={f.label.en} className="border-b border-ink/25 py-3 pr-4">
                    <dt className="text-sm text-muted">{f.label[lang]}</dt>
                    <dd className="font-semibold">{f.value[lang]}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href={href(lang, `/packages?destination=${d.slug}`)} className="btn btn-palm">
                  {copy.trips[lang]} {d.name} ({findPackages({ destination: d.slug, style: "", length: "" }).length})
                </Link>
                <Link href={href(lang, `/plan?destination=${d.slug}`)} className="link">
                  {ui.plan[lang]}
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <Gallery
                items={d.second}
                lang={lang}
                sizes="(min-width:1024px) 40vw, 100vw"
                gridClass="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-5"
                tileClass={["aspect-[3/4] lg:aspect-[4/3]", "aspect-[3/4] lg:ml-[22%] lg:aspect-[4/3]"]}
              />
            </div>
          </div>
        </article>
      ))}
    </>
  );
}
