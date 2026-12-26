"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="flex min-h-[90svh] flex-col justify-end gap-6 bg-canopy px-gutter pt-32 pb-16 text-ivory">
      <h1 className="text-title">This page did not load</h1>
      <p className="max-w-[46ch] text-lg">
        Check your connection, then try again. <span lang="id">Periksa koneksi Anda, lalu coba lagi.</span>
      </p>
      <button type="button" onClick={reset} className="btn btn-ivory self-start">
        Try again / Coba lagi
      </button>
    </section>
  );
}
