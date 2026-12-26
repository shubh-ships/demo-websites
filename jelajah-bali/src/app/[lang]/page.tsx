import type { Metadata } from "next";
import Link from "next/link";
import { IslandMap } from "@/components/island-map";
import { Photo } from "@/components/photo";
import { TripSearch } from "@/components/trip-search";
import { home } from "@/content/home";
import { packages } from "@/content/packages";
import { photos } from "@/content/photos";
import { brand, dayCount, ui } from "@/content/site";
import { stories } from "@/content/stories";
import { idr } from "@/lib/format";
import { href, toLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMeta(toLang((await params).lang), "/", {
    title: { en: "Jelajah Bali | Private Bali tours by local guides", id: "Jelajah Bali | Wisata Bali pribadi bersama pemandu lokal" },
    description: {
      en: "Private tours of Ubud, Uluwatu, Nusa Penida, Kintamani and Canggu with guides who live there. Clear prices in rupiah.",
      id: "Wisata pribadi ke Ubud, Uluwatu, Nusa Penida, Kintamani, dan Canggu bersama pemandu setempat. Harga jelas dalam rupiah.",
    },
    photo: photos.hero,
  });
}

export default async function Home({ params }: Props) {
  const lang = toLang((await params).lang);
  const { hero, experiences: exp, why, letters, cta } = home;
  const popular = packages.filter((p) => p.popular);
  return (
    <>
      <section className="on-dark relative flex min-h-[calc(100svh-4rem-4.5rem)] flex-col justify-between overflow-hidden bg-[#016d65] text-paper lg:min-h-[calc(100svh-8.5rem)]">
        <Photo photo={photos.hero} alt={hero.alt[lang]} sizes="100vw" priority className="!absolute inset-0" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(4_45_52/.5),rgb(4_45_52/.08)_38%,rgb(4_45_52/.12)_50%,rgb(4_45_52/.82))]" />
        <h1 className="relative px-gutter pt-[0.2em] text-mast font-extrabold tracking-[-0.075em] lg:whitespace-nowrap">{brand}</h1>
        <div className="relative grid items-end gap-8 px-gutter pb-8 lg:grid-cols-[1fr_auto] lg:pb-10">
          <p className="max-w-[24ch] font-read text-[clamp(1.6rem,1.2rem+1.7vw,2.7rem)] leading-[1.15]">{hero.text[lang]}</p>
          <ul className="border-t border-paper/60 lg:min-w-[25rem]">
            {hero.lines.map((l) => (
              <li key={l.path} className="border-b border-paper/40">
                <Link href={href(lang, l.path)} className="flex min-h-12 items-center font-semibold underline-offset-4 hover:underline">
                  {l.text[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <TripSearch lang={lang} />
      <p className="px-gutter py-3 text-sm text-muted">{ui.demo[lang]}</p>

      <IslandMap lang={lang} />

      <section className="px-gutter py-section" aria-labelledby="exp-title">
        <h2 id="exp-title" className="max-w-[12ch] text-title lg:text-[5.5vw]">
          {exp.title[lang]}
        </h2>
        <div className="mt-8 grid gap-x-10 gap-y-12 lg:-mt-12 lg:grid-cols-12">
          {exp.items.map((x, i) => (
            <Link
              key={x.path}
              href={href(lang, x.path)}
              className={`group block ${["lg:col-span-5 lg:mt-28", "lg:col-span-7", "lg:col-span-8 lg:col-start-3 lg:grid lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-8"][i]}`}
            >
              <Photo photo={x.photo} alt={x.alt[lang]} sizes="(min-width:1024px) 55vw, 100vw" className={`-mx-gutter lg:mx-0 ${["aspect-[4/3] lg:aspect-square", "aspect-[4/3] lg:aspect-[3/2]", "aspect-[4/5]"][i]}`} />
              <div>
                <h3 className="mt-4 text-sub underline-offset-4 group-hover:underline">{x.title[lang]}</h3>
                <p className="read mt-2 max-w-[42ch]">{x.text[lang]}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-ink/20 px-gutter py-section" aria-labelledby="pack-title">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
          <h2 id="pack-title" className="max-w-[14ch] text-title">
            {home.packages.title[lang]}
          </h2>
          <Link href={href(lang, "/packages")} className="link">
            {home.packages.all[lang]}
          </Link>
        </div>
        <ul className="mt-8 lg:mt-14">
          {popular.map((p) => (
            <li key={p.slug} className="border-t border-ink/25">
              <Link href={href(lang, `/packages#${p.slug}`)} className="group grid grid-cols-[6.5rem_1fr] items-center gap-x-5 gap-y-3 py-5 sm:grid-cols-[10rem_1fr] lg:grid-cols-[17rem_1fr_auto] lg:gap-x-12 lg:py-6">
                <Photo photo={p.photo} alt={p.alt[lang]} sizes="(min-width:1024px) 17rem, 10rem" className="aspect-square self-start lg:aspect-[3/2]" />
                <div>
                  <h3 className="text-sub underline-offset-4 group-hover:underline lg:text-[2.6rem]">{p.title[lang]}</h3>
                  <p className="read mt-2 hidden max-w-[48ch] sm:block">{p.text[lang]}</p>
                  <p className="mt-2 lg:hidden">
                    {dayCount(p.days, lang)}, {idr(p.price)}
                  </p>
                </div>
                <p className="hidden text-right lg:block">
                  <span className="block text-sub font-bold tracking-tight">{dayCount(p.days, lang)}</span>
                  {idr(p.price)} {ui.person[lang]}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid bg-ocean text-paper lg:grid-cols-[4fr_8fr]" aria-labelledby="why-title">
        <Photo photo={photos.palms} alt={why.alt[lang]} sizes="(min-width:1024px) 33vw, 100vw" className="aspect-[4/3] lg:aspect-auto" />
        <div className="px-gutter py-16 lg:py-section lg:pl-16">
          <h2 id="why-title" className="text-title lg:text-[7vw]">
            {why.title[lang]}
          </h2>
          <dl className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:mt-16">
            {why.items.map((w) => (
              <div key={w.title.en}>
                <dt className="text-xl font-bold tracking-tight">{w.title[lang]}</dt>
                <dd className="read mt-1 max-w-[38ch]">{w.text[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="px-gutter py-section" aria-labelledby="letters-title">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b-4 border-ink pb-3">
          <h2 id="letters-title" className="text-sub">
            {letters.title[lang]}
          </h2>
          <p className="text-sm text-muted">{letters.note[lang]}</p>
        </div>
        <div className="grid lg:grid-cols-3">
          {letters.items.map((l, i) => (
            <figure key={l.by} className={`border-b border-ink/25 py-7 lg:border-b-0 lg:px-8 ${i === 0 ? "lg:pl-0" : "lg:border-l"}`}>
              <blockquote className="font-read text-[1.45rem] leading-[1.4]">{l.text[lang]}</blockquote>
              <figcaption className="mt-4">
                <strong className="font-bold">{l.by}</strong>, {l.from[lang]}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="stories" className="scroll-mt-16 bg-beige px-gutter py-section" aria-labelledby="stories-title">
        <h2 id="stories-title" className="text-title">
          {home.stories.title[lang]}
        </h2>
        <div className="mt-8 grid gap-x-10 gap-y-10 lg:mt-12 lg:grid-cols-[7fr_5fr]">
          {stories.map((s, i) => (
            <Link key={s.slug} href={href(lang, `/stories/${s.slug}`)} className={`group ${i === 0 ? "block lg:row-span-2" : "grid grid-cols-[7rem_1fr] gap-5 border-t border-ink/30 pt-5 lg:grid-cols-[12rem_1fr] lg:content-start"}`}>
              <Photo photo={s.photo} alt={s.alt[lang]} sizes={i ? "(min-width:1024px) 12rem, 7rem" : "(min-width:1024px) 55vw, 100vw"} className={i ? "aspect-[3/4]" : "-mx-gutter aspect-[4/3] lg:mx-0"} />
              <div>
                <h3 className={`underline-offset-4 group-hover:underline ${i ? "text-2xl leading-tight lg:text-3xl" : "mt-5 text-title"}`}>{s.title[lang]}</h3>
                <p className={`read mt-2 max-w-[50ch] ${i ? "!text-[1.0625rem] !leading-[1.5]" : ""}`}>{s.intro[lang]}</p>
                <p className="mt-3 text-sm">
                  {home.stories.by[lang]} {s.by}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="on-dark relative isolate bg-palm-dark px-gutter py-section text-paper" aria-labelledby="cta-title">
        <Photo photo={photos.aerial} alt={cta.alt[lang]} sizes="100vw" className="!absolute inset-0 -z-10" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(7_50_38/.93),rgb(7_50_38/.55))]" />
        <h2 id="cta-title" className="max-w-[15ch] text-title">
          {cta.title[lang]}
        </h2>
        <p className="read mt-5 max-w-[48ch]">{cta.text[lang]}</p>
        <Link href={href(lang, "/plan")} className="btn btn-paper mt-8 !min-h-14 !px-8 text-lg">
          {ui.plan[lang]}
        </Link>
      </section>
    </>
  );
}
