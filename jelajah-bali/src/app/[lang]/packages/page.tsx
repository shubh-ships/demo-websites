import type { Metadata } from "next";
import { PackageList } from "@/components/package-list";
import { photos } from "@/content/photos";
import { toLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

const copy = {
  title: { en: "Tour packages", id: "Paket wisata" },
  text: { en: "Private trips for two or more. Everything in the list is in the price.", id: "Perjalanan pribadi untuk dua orang atau lebih. Semua yang tertulis sudah termasuk harga." },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMeta(toLang((await params).lang), "/packages", {
    title: { en: "Bali tour packages and prices", id: "Paket wisata Bali dan harga" },
    description: {
      en: "Day trips to seven-day journeys across Bali, with highlights, inclusions and prices per person in rupiah.",
      id: "Dari wisata sehari sampai tujuh hari keliling Bali, lengkap dengan isi paket dan harga per orang.",
    },
    photo: photos.broken,
  });
}

export default async function Packages({ params }: Props) {
  const lang = toLang((await params).lang);
  return (
    <>
      <section className="grid gap-6 px-gutter pt-12 pb-10 lg:grid-cols-[1fr_auto] lg:items-end lg:pt-20">
        <h1 className="text-[clamp(3rem,10.5vw,11rem)] leading-[0.88] font-extrabold tracking-[-0.07em] text-palm">{copy.title[lang]}</h1>
        <p className="read max-w-[34ch] lg:pb-2">{copy.text[lang]}</p>
      </section>
      <PackageList lang={lang} />
    </>
  );
}
