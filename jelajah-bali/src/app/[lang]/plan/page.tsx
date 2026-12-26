import type { Metadata } from "next";
import { Photo } from "@/components/photo";
import { PlannerForm } from "@/components/planner-form";
import { photos } from "@/content/photos";
import { copy } from "@/content/planner";
import { toLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMeta(toLang((await params).lang), "/plan", {
    title: { en: "Plan a custom Bali trip", id: "Rancang liburan Bali Anda" },
    description: {
      en: "Tell us your dates, group and budget, and get a private day-by-day Bali plan from local guides.",
      id: "Beri tahu tanggal, jumlah orang, dan anggaran Anda, lalu terima rencana perjalanan Bali hari per hari dari pemandu lokal.",
    },
    photo: photos.wave,
  });
}

export default async function Plan({ params }: Props) {
  const lang = toLang((await params).lang);
  return (
    <>
      <section className="grid lg:min-h-[52svh] lg:grid-cols-[7fr_5fr]">
        <div className="flex flex-col justify-end gap-4 px-gutter pt-12 pb-8 lg:pb-12">
          <h1 className="text-[clamp(3rem,9vw,9rem)] leading-[0.86] font-extrabold tracking-[-0.07em] text-palm">{copy.title[lang]}</h1>
          <p className="read max-w-[44ch]">{copy.text[lang]}</p>
        </div>
        <Photo photo={photos.wave} alt={copy.alt[lang]} sizes="(min-width:1024px) 42vw, 100vw" priority className="aspect-[16/9] lg:aspect-auto" />
      </section>
      <div className="border-t border-ink/20">
        <PlannerForm lang={lang} />
      </div>
    </>
  );
}
