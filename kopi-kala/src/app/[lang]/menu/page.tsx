import type { Metadata } from "next";
import Link from "next/link";
import { MenuList } from "@/components/menu-list";
import { Photo } from "@/components/photo";
import { gallery } from "@/content/home";
import { photos } from "@/content/photos";
import { ui } from "@/content/site";
import { href, toLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

const copy = {
  title: { en: "The menu", id: "Menu" },
  text: { en: "Made to share. Two people usually order four plates and regret nothing.", id: "Untuk disantap bersama. Berdua biasanya memesan empat piring dan tidak menyesal." },
  tax: { en: "Prices exclude 10% restaurant tax (PB1) and 7% service. Tell us about allergies when you order.", id: "Harga belum termasuk pajak restoran (PB1) 10% dan layanan 7%. Beri tahu kami soal alergi saat memesan." },
  hungry: { en: "Hungry now?", id: "Sudah lapar?" },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMeta(toLang((await params).lang), "/menu", {
    title: { en: "Menu and prices", id: "Menu dan harga" },
    description: {
      en: "Starters, traditional Indonesian dishes, mains, desserts and coffee at Kopi & Kala, with photos and prices in rupiah.",
      id: "Pembuka, masakan Nusantara, hidangan utama, pencuci mulut, dan kopi di Kopi & Kala, lengkap dengan foto dan harga.",
    },
    photo: photos.spread,
  });
}

export default async function MenuPage({ params }: Props) {
  const lang = toLang((await params).lang);
  return (
    <>
      <section className="grid bg-espresso text-cream lg:grid-cols-2">
        <div className="flex flex-col justify-end px-gutter pt-16 pb-8 lg:pt-40 lg:pb-12">
          <h1 className="text-hero">{copy.title[lang]}</h1>
          <p className="mt-5 max-w-[40ch] text-xl">{copy.text[lang]}</p>
        </div>
        <Photo photo={photos.spread} alt={gallery[2].alt[lang]} sizes="(min-width:1024px) 50vw, 100vw" priority className="aspect-[16/10] lg:aspect-auto lg:min-h-[34rem]" />
      </section>
      <MenuList lang={lang} />
      <p className="max-w-[70ch] px-gutter pt-14 pb-section text-sm">{copy.tax[lang]}</p>
      <section className="flex flex-col items-start gap-6 bg-terra px-gutter py-16 text-milk sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-title">{copy.hungry[lang]}</h2>
        <Link href={href(lang, "/reservation")} className="btn btn-dark">
          {ui.reserve[lang]}
        </Link>
      </section>
    </>
  );
}
