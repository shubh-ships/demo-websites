import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[90svh] flex-col justify-end gap-6 bg-canopy px-gutter pt-32 pb-16 text-ivory">
      <title>Page not found | Teduh Escapes</title>
      <h1 className="max-w-[12ch] text-hero">This path ends here</h1>
      <p className="max-w-[46ch] text-lg">
        We could not find that page. <span lang="id">Halaman ini tidak ditemukan.</span>
      </p>
      <div className="flex flex-wrap gap-4">
        <Link href="/" className="btn btn-ivory">
          Go to the home page
        </Link>
        <Link href="/id" lang="id" className="btn border border-ivory/50">
          Ke beranda
        </Link>
      </div>
    </section>
  );
}
