"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="flex min-h-[80svh] flex-col justify-end gap-6 bg-espresso px-gutter py-14 text-cream">
      <h1 className="text-title">This page did not load</h1>
      <p className="max-w-[46ch] text-xl">
        Check your connection, then try again. <span lang="id">Periksa koneksi Anda, lalu coba lagi.</span>
      </p>
      <button type="button" onClick={reset} className="btn btn-terra self-start">
        Try again / Coba lagi
      </button>
    </section>
  );
}
