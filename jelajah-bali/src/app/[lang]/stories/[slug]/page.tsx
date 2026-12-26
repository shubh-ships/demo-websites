import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/photo";
import { home } from "@/content/home";
import { ui } from "@/content/site";
import { stories, story } from "@/content/stories";
import { href, toLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const generateStaticParams = () => stories.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const s = story(slug);
  return s ? pageMeta(toLang(lang), `/stories/${slug}`, { title: s.title, description: s.intro, photo: s.photo }) : {};
}

const more = { en: "Keep reading", id: "Baca juga" };

export default async function Story({ params }: Props) {
  const p = await params;
  const lang = toLang(p.lang);
  const s = story(p.slug);
  if (!s) notFound();
  return (
    <>
      <article>
        <header className="grid lg:min-h-[calc(100svh-4rem)] lg:grid-cols-2">
          <div className="flex flex-col justify-end gap-5 px-gutter pt-12 pb-8 lg:pb-14">
            <h1 className="text-[clamp(2.7rem,6.4vw,7rem)] leading-[0.92] font-extrabold tracking-[-0.06em] text-palm">{s.title[lang]}</h1>
            <p className="max-w-[36ch] font-read text-2xl leading-snug">{s.intro[lang]}</p>
            <p className="text-sm">
              {home.stories.by[lang]} {s.by}
            </p>
          </div>
          <Photo photo={s.photo} alt={s.alt[lang]} sizes="(min-width:1024px) 50vw, 100vw" priority className="aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto" />
        </header>
        <div className="mx-auto max-w-[38rem] space-y-6 px-gutter py-12 font-read text-[1.3125rem] leading-[1.62] sm:px-0 lg:py-24">
          {s.body.map((b) => (
            <p key={b.en}>{b[lang]}</p>
          ))}
        </div>
      </article>
      <aside className="bg-beige px-gutter py-14" aria-labelledby="more-title">
        <h2 id="more-title" className="text-sub">
          {more[lang]}
        </h2>
        <ul className="mt-4 grid gap-x-10 lg:grid-cols-2">
          {stories
            .filter((x) => x.slug !== s.slug)
            .map((x) => (
              <li key={x.slug} className="border-t border-ink/30">
                <Link href={href(lang, `/stories/${x.slug}`)} className="block py-4 text-2xl font-bold tracking-[-0.035em] underline-offset-4 hover:underline">
                  {x.title[lang]}
                </Link>
              </li>
            ))}
        </ul>
        <Link href={href(lang, "/plan")} className="btn btn-palm mt-8">
          {ui.plan[lang]}
        </Link>
      </aside>
    </>
  );
}
