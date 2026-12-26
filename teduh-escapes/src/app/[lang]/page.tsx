import type { Metadata } from "next";
import Link from "next/link";
import { DateCta } from "@/components/date-cta";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { Photo } from "@/components/photo";
import { Quotes } from "@/components/quotes";
import { VillaIndex } from "@/components/villa-index";
import { day } from "@/content/experiences";
import { gallery, home } from "@/content/home";
import { photos } from "@/content/photos";
import { ui } from "@/content/site";
import { href, toLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMeta(toLang((await params).lang), "/", {
    title: { en: "Teduh Escapes | Private pool villas in Bali", id: "Teduh Escapes | Vila berkolam pribadi di Bali" },
    description: {
      en: "Twenty-two private pool villas under old trees above the sea at Pecatu, Bali. Spa, private dining and quiet days.",
      id: "Dua puluh dua vila berkolam pribadi di bawah pohon tua di atas laut Pecatu, Bali. Spa, makan malam pribadi, dan hari yang tenang.",
    },
    photo: photos.hero,
  });
}

export default async function Home({ params }: Props) {
  const lang = toLang((await params).lang);
  const { hero, intro, day: dayCopy, dining } = home;
  return (
    <>
      <Hero photo={photos.hero} alt={hero.alt[lang]} title={hero.title[lang]}>
        <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mt-8">
          <p className="max-w-[40ch] text-lg">{hero.text[lang]}</p>
          <Link href={href(lang, "/booking")} className="btn btn-ivory self-start sm:hidden">
            {ui.book[lang]}
          </Link>
        </div>
      </Hero>

      <section className="grid items-end gap-12 px-gutter py-section lg:grid-cols-[7fr_4fr] lg:gap-24">
        <div>
          <h2>
            <dfn className="block text-[clamp(5rem,17vw,15rem)] leading-[0.8] not-italic">{intro.word}</dfn>
          </h2>
          <p className="mt-6 text-stone lg:ml-2">{intro.meaning[lang]}</p>
          <div className="mt-12 lg:mt-20 lg:ml-[18%]">
            <p className="max-w-[34ch] font-serif text-lede">{intro.text[lang]}</p>
            <p className="mt-6 max-w-[48ch]">{intro.text2[lang]}</p>
          </div>
        </div>
        <Photo photo={photos.intro} alt={intro.alt[lang]} sizes="(min-width:1024px) 33vw, 100vw" className="aspect-[4/5] lg:aspect-[3/4.4]" />
      </section>

      <VillaIndex lang={lang} />

      <section className="py-section" aria-labelledby="day-title">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3 px-gutter">
          <h2 id="day-title" className="max-w-[12ch] text-title">
            {dayCopy.title[lang]}
          </h2>
          <Link href={href(lang, "/experiences")} className="link">
            {dayCopy.all[lang]}
          </Link>
        </div>
        <ol className="no-scrollbar mt-10 flex snap-x scroll-px-gutter gap-4 overflow-x-auto px-gutter lg:mt-16 lg:gap-6" tabIndex={0} aria-labelledby="day-title">
          {day.map((d, i) => (
            <li key={d.time} className={`w-[72vw] max-w-[22rem] shrink-0 snap-start lg:w-[25vw] lg:max-w-none ${["lg:mt-0", "lg:mt-20", "lg:mt-8", "lg:mt-28", "lg:mt-4"][i]}`}>
              <p className="border-t border-charcoal/30 pt-3 font-serif text-3xl tabular-nums">
                <time dateTime={d.time.replace(".", ":")}>{d.time}</time>
              </p>
              <Photo photo={d.photo} alt={d.alt[lang]} sizes="(min-width:1024px) 25vw, 72vw" className="mt-3 aspect-[3/4]" />
              <h3 className="mt-4 text-2xl">{d.title[lang]}</h3>
              <p className="mt-1 max-w-[30ch] text-stone">{d.text[lang]}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-sand" aria-labelledby="dining-title">
        <div className="grid lg:grid-cols-2">
          <Photo photo={photos.plating} alt={dining.alt1[lang]} sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:min-h-full" />
          <div className="px-gutter py-16 lg:py-section">
            <h2 id="dining-title" className="max-w-[14ch] text-title">
              {dining.title[lang]}
            </h2>
            <p className="mt-6 max-w-[50ch] text-lg">{dining.text[lang]}</p>
            <dl className="mt-12">
              {dining.venues.map((v) => (
                <div key={v.name} className="grid gap-x-6 border-t border-charcoal/25 py-5 sm:grid-cols-[8rem_1fr]">
                  <dt className="font-serif text-3xl leading-tight">{v.name}</dt>
                  <dd className="self-center">{v.text[lang]}</dd>
                </div>
              ))}
            </dl>
            <a href={whatsappLink(ui.waHello[lang])} target="_blank" rel="noopener" className="btn btn-line mt-6">
              {dining.reserve[lang]}
            </a>
          </div>
        </div>
      </section>

      <section className="pt-section" aria-labelledby="gallery-title">
        <h2 id="gallery-title" className="px-gutter text-title">
          {home.gallery.title[lang]}
        </h2>
        <Gallery
          items={gallery}
          lang={lang}
          sizes="(min-width:1024px) 33vw, 50vw"
          gridClass="mt-10 grid auto-rows-[44vw] grid-cols-2 gap-2 px-2 lg:mt-14 lg:auto-rows-[21vw] lg:grid-cols-4 lg:gap-3 lg:px-3"
          tileClass={["row-span-2", "", "", "col-span-2 lg:col-span-1 lg:row-span-2", "", ""]}
        />
      </section>

      <Quotes lang={lang} />
      <DateCta lang={lang} />
    </>
  );
}
