import type { Metadata } from "next";
import Link from "next/link";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { photos } from "@/content/photos";
import { ui } from "@/content/site";
import { villas } from "@/content/villas";
import { idr } from "@/lib/format";
import { href, toLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

const copy = {
  title: { en: "Villas", id: "Vila" },
  text: { en: "Four kinds of villa, all with a private pool. Prices are per villa and include breakfast.", id: "Empat jenis vila, semuanya berkolam pribadi. Harga per vila, sudah termasuk sarapan." },
  tax: { en: "Before 21% tax and service", id: "Belum termasuk pajak dan layanan 21%" },
  compare: { en: "At a glance", id: "Sekilas" },
  enquire: { en: "Ask about this villa", id: "Tanyakan vila ini" },
  included: { en: "Included", id: "Termasuk" },
  size: { en: "Size", id: "Luas" },
  guests: { en: "Guests", id: "Tamu" },
  bedrooms: { en: "Bedrooms", id: "Kamar tidur" },
  pool: { en: "Pool", id: "Kolam" },
  price: { en: "Per night", id: "Per malam" },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMeta(toLang((await params).lang), "/villas", {
    title: { en: "Private pool villas and prices", id: "Vila berkolam pribadi dan harga" },
    description: {
      en: "Compare the Garden, Forest and Cliff villas and the three-bedroom Family House. Sizes, amenities and prices in rupiah.",
      id: "Bandingkan Vila Taman, Vila Hutan, Vila Tebing, dan Rumah Keluarga tiga kamar. Luas, fasilitas, dan harga dalam rupiah.",
    },
    photo: photos.cliffLiving,
  });
}

export default async function Villas({ params }: Props) {
  const lang = toLang((await params).lang);
  return (
    <>
      <Hero short photo={photos.cliffLiving} alt={villas[2].gallery[0].alt[lang]} title={copy.title[lang]}>
        <p className="mt-5 max-w-[46ch] text-lg">{copy.text[lang]}</p>
      </Hero>

      <nav aria-label={copy.compare[lang]} className="px-gutter pt-16 lg:pt-24">
        <ul>
          {villas.map((v) => (
            <li key={v.slug}>
              <a
                href={`#${v.slug}`}
                className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-t border-charcoal/25 py-4 transition-colors hover:text-leaf lg:grid-cols-[2fr_1fr_1fr_1.4fr]"
              >
                <span className="font-serif text-3xl lg:text-4xl">{v.name[lang]}</span>
                <span className="hidden lg:block">{v.size} m²</span>
                <span className="col-start-1 row-start-2 text-stone lg:col-start-auto lg:row-start-auto lg:text-inherit">
                  {v.guests} {copy.guests[lang].toLowerCase()}
                </span>
                <span className="text-right tabular-nums">{idr(v.price)}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="border-t border-charcoal/25 pt-3 text-right text-sm text-stone">{copy.tax[lang]}</p>
      </nav>

      {villas.map((v, i) => (
        <section key={v.slug} id={v.slug} aria-labelledby={`${v.slug}-name`} className="scroll-mt-20 pt-section">
          <Gallery
            items={v.gallery}
            lang={lang}
            sizes="(min-width:1024px) 60vw, 100vw"
            gridClass={`grid gap-2 px-2 lg:h-[46vw] lg:max-h-[54rem] lg:gap-3 lg:px-3 grid-cols-2 lg:grid-rows-2 ${i % 2 ? "lg:grid-cols-[3fr_5fr]" : "lg:grid-cols-[5fr_3fr]"}`}
            tileClass={[
              `col-span-2 aspect-[4/3] lg:aspect-auto lg:col-span-1 lg:row-span-2 ${i % 2 ? "lg:col-start-2 lg:row-start-1" : ""}`,
              "aspect-square lg:aspect-auto",
              "aspect-square lg:aspect-auto",
            ]}
          />
          <div className="grid gap-x-20 gap-y-10 px-gutter pt-9 lg:grid-cols-[7fr_5fr] lg:pt-12">
            <div>
              <h2 id={`${v.slug}-name`} className="text-title">
                {v.name[lang]}
              </h2>
              <p className="mt-5 max-w-[36ch] font-serif text-lede">{v.line[lang]}</p>
              <p className="mt-5 max-w-[60ch]">{v.description[lang]}</p>
            </div>
            <div>
              <p className="font-serif text-4xl">{idr(v.price)}</p>
              <p className="text-stone">
                {ui.perNight[lang]}. {copy.tax[lang]}.
              </p>
              <dl className="mt-6 grid grid-cols-2 gap-x-8 gap-y-4 border-y border-charcoal/25 py-5">
                {[
                  [copy.size[lang], `${v.size} m²`],
                  [copy.guests[lang], v.guests],
                  [copy.bedrooms[lang], v.bedrooms],
                  [copy.pool[lang], v.pool[lang]],
                ].map(([k, x]) => (
                  <div key={k}>
                    <dt className="text-sm text-stone">{k}</dt>
                    <dd>{x}</dd>
                  </div>
                ))}
              </dl>
              <h3 className="mt-6 text-2xl">{copy.included[lang]}</h3>
              <ul className="mt-2 grid gap-x-8 gap-y-1 sm:grid-cols-2">
                {v.amenities.map((a) => (
                  <li key={a.en}>{a[lang]}</li>
                ))}
              </ul>
              <Link href={href(lang, `/booking?villa=${v.slug}`)} className="btn btn-leaf mt-8 w-full sm:w-auto">
                {copy.enquire[lang]}
              </Link>
            </div>
          </div>
        </section>
      ))}
      <div className="h-section" />
    </>
  );
}
