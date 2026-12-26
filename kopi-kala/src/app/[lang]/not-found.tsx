import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] flex-col justify-end gap-6 bg-terra px-gutter py-14 text-milk">
      <title>Page not found | Kopi & Kala</title>
      <h1 className="max-w-[11ch] text-hero">That one is sold out</h1>
      <p className="max-w-[46ch] text-xl">
        We could not find this page. <span lang="id">Halaman ini tidak ditemukan.</span>
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/menu" className="btn btn-dark">
          See the menu
        </Link>
        <Link href="/id/menu" lang="id" className="btn btn-line">
          Lihat menu
        </Link>
      </div>
    </section>
  );
}
