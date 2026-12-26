import type { Metadata } from "next";
import Link from "next/link";
import { Gallery } from "@/components/gallery";
import { MenuPeek } from "@/components/menu-peek";
import { Photo } from "@/components/photo";
import { Signatures } from "@/components/signatures";
import { gallery, home } from "@/content/home";
import { photos } from "@/content/photos";
import { ui } from "@/content/site";
import { href, toLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMeta(toLang((await params).lang), "/", {
    title: { en: "Kopi & Kala | Indonesian restaurant in Senopati, Jakarta", id: "Kopi & Kala | Restoran Indonesia di Senopati, Jakarta" },
    description: {
      en: "Eight-hour rendang, charcoal satay and Gayo coffee. Lunch and dinner in Senopati, South Jakarta. Reserve online or on WhatsApp.",
      id: "Rendang delapan jam, sate arang, dan kopi Gayo. Makan siang dan malam di Senopati, Jakarta Selatan. Reservasi online atau lewat WhatsApp.",
    },
    photo: photos.hero,
  });
}

export default async function Home({ params }: Props) {
  const lang = toLang((await params).lang);
  const { hero, intro, signature, menu, chef, rooms, quotes, cta } = home;
  return (
    <>
      <section className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-end bg-espresso text-cream">
        <Photo photo={photos.hero} alt={hero.alt[lang]} sizes="100vw" priority className="!absolute inset-0" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,#2b1610_4%,rgb(43_22_16/.55)_42%,rgb(43_22_16/.05)_80%)]" />
        <div className="relative px-gutter pt-40 pb-8">
          <h1 className="max-w-[13ch] text-hero">{hero.title[lang]}</h1>
          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-[34ch] text-xl">{hero.text[lang]}</p>
            <div className="grid grid-cols-2 gap-3 sm:flex">
              <Link href={href(lang, "/reservation")} className="btn btn-terra !px-4 sm:!px-6">
                {ui.reserve[lang]}
              </Link>
              <Link href={href(lang, "/menu")} className="btn btn-cream !px-4 sm:!px-6">
                {hero.menu[lang]}
              </Link>
            </div>
          </div>
          <p className="mt-6 text-sm opacity-85">{ui.demo[lang]}</p>
        </div>
      </section>

      <section className="grid gap-8 pt-section lg:grid-cols-[7fr_5fr] lg:gap-0">
        <div className="px-gutter lg:pb-section">
          <h2 className="max-w-[14ch] text-title">{intro.title[lang]}</h2>
          <p className="mt-8 max-w-[48ch] text-xl leading-relaxed">{intro.text[lang]}</p>
          <p className="mt-6 font-bold">{intro.note[lang]}</p>
        </div>
        <Photo photo={photos.table} alt={intro.alt[lang]} sizes="(min-width:1024px) 42vw, 100vw" className="aspect-[4/3] lg:aspect-auto lg:min-h-[34rem]" />
      </section>

      <section className="bg-terra pt-section text-milk" aria-labelledby="sig-title">
        <div className="grid items-end gap-5 px-gutter lg:grid-cols-[7fr_5fr]">
          <h2 id="sig-title" className="max-w-[12ch] text-title">
            {signature.title[lang]}
          </h2>
          <p className="max-w-[44ch] text-lg">{signature.text[lang]}</p>
        </div>
        <Signatures lang={lang} />
      </section>

      <section className="bg-espresso py-section text-cream" aria-labelledby="menu-title">
        <div className="flex flex-wrap items-end justify-between gap-4 px-gutter">
          <h2 id="menu-title" className="text-title">
            {menu.title[lang]}
          </h2>
          <Link href={href(lang, "/menu")} className="link">
            {menu.all[lang]}
          </Link>
        </div>
        <MenuPeek lang={lang} label={menu.title[lang]} />
      </section>

      <section id="chef" className="grid scroll-mt-16 lg:grid-cols-[5fr_7fr]">
        <Photo photo={photos.chef} alt={chef.alt[lang]} sizes="(min-width:1024px) 42vw, 100vw" className="aspect-[4/5] lg:aspect-auto lg:min-h-[52rem]" />
        <div className="flex flex-col justify-between gap-12 px-gutter py-14 lg:py-section lg:pl-20">
          <h2 className="max-w-[17ch] text-title">{chef.title[lang]}</h2>
          <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
            <p>
              <span className="block font-bold">{chef.name}</span>
              {chef.role[lang]}
            </p>
            <div className="max-w-[56ch] space-y-4">
              <p>{chef.text[lang]}</p>
              <p>{chef.text2[lang]}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="rooms" className="scroll-mt-16 bg-espresso pt-section text-cream" aria-labelledby="rooms-title">
        <h2 id="rooms-title" className="px-gutter text-title">
          {rooms.title[lang]}
        </h2>
        <ul className="mt-10 grid lg:mt-14 lg:grid-cols-[2fr_1fr] lg:grid-rows-2">
          {rooms.items.map((r, i) => (
            <li key={r.name.en} className={`relative flex flex-col ${i === 0 ? "lg:row-span-2" : ""}`}>
              <Photo photo={r.photo} alt={r.alt[lang]} sizes={i === 0 ? "(min-width:1024px) 66vw, 100vw" : "(min-width:1024px) 33vw, 100vw"} className={i === 0 ? "aspect-[4/3] lg:aspect-auto lg:min-h-[44rem] lg:flex-1" : "aspect-[4/3] lg:aspect-auto lg:min-h-[15rem] lg:flex-1"} />
              <div className="px-gutter py-6 lg:min-h-32">
                <h3 className="text-sub">{r.name[lang]}</h3>
                <p className="mt-1 max-w-[46ch] opacity-85">{r.text[lang]}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="pt-section" aria-labelledby="gallery-title">
        <h2 id="gallery-title" className="px-gutter text-title">
          {home.gallery.title[lang]}
        </h2>
        <Gallery
          items={gallery}
          lang={lang}
          sizes="(min-width:1024px) 40vw, 80vw"
          gridClass="no-scrollbar mt-8 flex h-[24rem] snap-x gap-0 overflow-x-auto lg:mt-12 lg:h-[34rem]"
          tileClass={["h-full w-[82vw] shrink-0 snap-start lg:w-auto lg:flex-[5]", "h-full w-[58vw] shrink-0 snap-start lg:w-auto lg:flex-[2]", "h-full w-[82vw] shrink-0 snap-start lg:w-auto lg:flex-[4]", "h-full w-[58vw] shrink-0 snap-start lg:w-auto lg:flex-[2]", "h-full w-[58vw] shrink-0 snap-start lg:w-auto lg:flex-[2]"]}
        />
      </section>

      <section className="px-gutter py-section" aria-labelledby="quotes-title">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b-2 border-espresso pb-4">
          <h2 id="quotes-title" className="text-sub">
            {quotes.title[lang]}
          </h2>
          <p className="text-sm">{quotes.note[lang]}</p>
        </div>
        <div className="mt-10 space-y-12 lg:mt-14 lg:space-y-16">
          {quotes.items.map((q, i) => (
            <figure key={q.name} className={["lg:mr-[25%]", "lg:ml-[42%]", "lg:mr-[15%] lg:ml-[14%]"][i]}>
              <blockquote className={`font-display leading-[1.12] tracking-tight text-terra ${i === 1 ? "text-[clamp(1.6rem,1rem+2.6vw,3.4rem)]" : "text-[clamp(1.5rem,1rem+1.9vw,2.7rem)]"}`}>
                {q.text[lang]}
              </blockquote>
              <figcaption className="mt-3 font-bold">
                {q.name}, {q.from[lang]}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-terra px-gutter py-section text-milk" aria-labelledby="cta-title">
        <h2 id="cta-title" className="text-title">
          {cta.title[lang]}
        </h2>
        <p className="mt-3 text-lg">{cta.text[lang]}</p>
        <ul className="mt-8 grid grid-cols-4 border-t-2 border-l-2 border-milk lg:mt-12 lg:grid-cols-8">
          {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
            <li key={n} className="border-r-2 border-b-2 border-milk">
              <Link
                href={href(lang, `/reservation?guests=${n}`)}
                aria-label={`${cta.people[lang]} ${n}`}
                className="grid aspect-square place-items-center font-display text-[clamp(1.8rem,5vw,4.5rem)] leading-none transition-colors hover:bg-milk hover:text-terra"
              >
                {n}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
