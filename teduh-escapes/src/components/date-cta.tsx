"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { home } from "@/content/home";
import { photos } from "@/content/photos";
import { href, type Lang } from "@/lib/i18n";
import { useToday } from "@/lib/use-today";
import { fields } from "@/content/booking";
import { Field } from "./field";
import { Photo } from "./photo";

/** Picks up the dates here and carries them to the booking form. */
export function DateCta({ lang }: { lang: Lang }) {
  const router = useRouter();
  const today = useToday();
  const [checkIn, setIn] = useState("");
  const [checkOut, setOut] = useState("");
  const copy = home.cta;
  return (
    <section className="relative isolate bg-canopy px-gutter py-section text-ivory">
      <Photo photo={photos.deck} alt={copy.alt[lang]} sizes="100vw" className="!absolute inset-0 -z-10" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[#161b14]/65" />
      <form
        className="max-w-3xl"
        onSubmit={(e) => {
          e.preventDefault();
          const q = new URLSearchParams();
          if (checkIn) q.set("in", checkIn);
          if (checkOut) q.set("out", checkOut);
          router.push(`${href(lang, "/booking")}${q.size ? `?${q}` : ""}`);
        }}
      >
        <h2 className="text-title">{copy.title[lang]}</h2>
        <div className="mt-10 grid items-end gap-x-8 gap-y-6 sm:grid-cols-[1fr_1fr_auto]">
          <Field label={fields.checkIn[lang]} className="field-dark">
            {(p) => <input {...p} type="date" min={today} value={checkIn} onChange={(e) => setIn(e.target.value)} />}
          </Field>
          <Field label={fields.checkOut[lang]} className="field-dark">
            {(p) => <input {...p} type="date" min={checkIn || today} value={checkOut} onChange={(e) => setOut(e.target.value)} />}
          </Field>
          <button className="btn btn-ivory">{copy.button[lang]}</button>
        </div>
      </form>
    </section>
  );
}
