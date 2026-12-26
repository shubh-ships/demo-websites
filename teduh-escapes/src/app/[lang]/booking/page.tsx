import type { Metadata } from "next";
import { BookingForm } from "@/components/booking-form";
import { Hero } from "@/components/hero";
import { booking } from "@/content/booking";
import { photos } from "@/content/photos";
import { toLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMeta(toLang((await params).lang), "/booking", {
    title: booking.title,
    description: {
      en: "Choose dates and a villa, see the full price in rupiah, and send a booking request to Teduh Escapes.",
      id: "Pilih tanggal dan vila, lihat harga lengkap dalam rupiah, lalu kirim permintaan pemesanan ke Teduh Escapes.",
    },
    photo: photos.cliffTerrace,
  });
}

export default async function Booking({ params }: Props) {
  const lang = toLang((await params).lang);
  return (
    <>
      <Hero short photo={photos.cliffTerrace} alt={booking.alt[lang]} title={booking.title[lang]}>
        <p className="mt-5 max-w-[46ch] text-lg">{booking.text[lang]}</p>
      </Hero>
      <section className="px-gutter py-16 lg:py-28">
        <BookingForm lang={lang} />
      </section>
    </>
  );
}
