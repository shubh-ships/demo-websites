import Link from "next/link";

export default function NotFound() {
  return (
    <section className="on-dark flex min-h-[80svh] flex-col justify-end gap-6 bg-ocean px-gutter py-14 text-paper">
      <title>Page not found | Jelajah Bali</title>
      <h1 className="max-w-[10ch] text-[clamp(3rem,10vw,10rem)] leading-[0.88] font-extrabold tracking-[-0.065em]">You are off the map</h1>
      <p className="read max-w-[46ch]">
        We could not find this page. <span lang="id">Halaman ini tidak ditemukan.</span>
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/destinations" className="btn btn-paper">
          See destinations
        </Link>
        <Link href="/id/destinations" lang="id" className="btn btn-line">
          Lihat destinasi
        </Link>
      </div>
    </section>
  );
}
