"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { booking as copy, errors as err, fields as f } from "@/content/booking";
import { contact, ui } from "@/content/site";
import { villaBySlug, villas } from "@/content/villas";
import { idr, isoDate, longDate, nightsBetween } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { submitEnquiry } from "@/lib/submit";
import { useToday } from "@/lib/use-today";
import { whatsappLink } from "@/lib/whatsapp";
import { Field } from "./field";
import { Photo } from "./photo";

const TAX = 0.21;

const schema = (lang: Lang) =>
  z
    .object({
      name: z.string().trim().min(2, err.name[lang]),
      email: z.email(err.email[lang]),
      phone: z.string().refine((v) => /^\d{9,15}$/.test(v.replace(/[\s()+.-]/g, "")), err.phone[lang]),
      checkIn: z.string().refine((v) => v !== "" && v >= isoDate(new Date()), err.checkIn[lang]),
      checkOut: z.string(),
      guests: z.string(),
      villa: z.string().min(1, err.villa[lang]),
      requests: z.string().max(600, err.requests[lang]),
    })
    .check((ctx) => {
      const v = ctx.value;
      if (!v.checkOut || v.checkOut <= v.checkIn)
        ctx.issues.push({ code: "custom", input: v.checkOut, path: ["checkOut"], message: err.checkOut[lang] });
      const max = villaBySlug(v.villa)?.guests;
      if (max && Number(v.guests) > max)
        ctx.issues.push({ code: "custom", input: v.guests, path: ["guests"], message: err.tooMany[lang].replace("{n}", String(max)) });
    });

type Values = z.infer<ReturnType<typeof schema>>;

const price = (slug: string, from: string, to: string) => {
  const villa = villaBySlug(slug);
  const nights = from && to ? nightsBetween(from, to) : 0;
  if (!villa || !(nights > 0)) return null;
  const room = villa.price * nights;
  const tax = Math.round(room * TAX);
  return { villa, nights, room, tax, total: room + tax };
};

function Estimate({ lang, slug, from, to }: { lang: Lang; slug: string; from: string; to: string }) {
  const p = price(slug, from, to);
  if (!p) return <p className="mt-3 text-stone">{copy.estimateEmpty[lang]}</p>;
  return (
    <dl className="mt-3 grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 tabular-nums">
      <dt>
        {p.villa.name[lang]}, {p.nights} {p.nights === 1 ? copy.night[lang] : copy.nights[lang]}
      </dt>
      <dd className="text-right">{idr(p.room)}</dd>
      <dt>{copy.tax[lang]}</dt>
      <dd className="text-right">{idr(p.tax)}</dd>
      <dt className="border-t border-charcoal/25 pt-3 font-serif text-2xl">{copy.total[lang]}</dt>
      <dd className="border-t border-charcoal/25 pt-3 text-right font-serif text-2xl">{idr(p.total)}</dd>
    </dl>
  );
}

export function BookingForm({ lang }: { lang: Lang }) {
  const today = useToday();
  const [done, setDone] = useState<Values | null>(null);
  const [failed, setFailed] = useState(false);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const resolver = useMemo(() => zodResolver(schema(lang)), [lang]);
  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver,
    defaultValues: { name: "", email: "", phone: "", checkIn: "", checkOut: "", guests: "2", villa: "", requests: "" },
  });
  const [slug, from, to] = useWatch({ control, name: ["villa", "checkIn", "checkOut"] });
  const villa = villaBySlug(slug);

  // Dates and villa chosen on other pages arrive in the address: /booking?villa=cliff&in=2027-02-01&out=2027-02-04
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const date = (v: string | null) => (v && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : "");
    if (villaBySlug(q.get("villa"))) setValue("villa", q.get("villa")!);
    if (date(q.get("in"))) setValue("checkIn", q.get("in")!);
    if (date(q.get("out"))) setValue("checkOut", q.get("out")!);
  }, [setValue]);

  useEffect(() => {
    if (!done) return;
    doneRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
    doneRef.current?.focus({ preventScroll: true });
  }, [done]);

  const onSubmit = handleSubmit(async (values) => {
    setFailed(false);
    try {
      await submitEnquiry(values);
      setDone(values);
    } catch {
      setFailed(true);
    }
  });

  if (done) {
    const v = villaBySlug(done.villa)!;
    const rows: [string, string][] = [
      [f.villa[lang], v.name[lang]],
      [f.checkIn[lang], longDate(done.checkIn, lang)],
      [f.checkOut[lang], longDate(done.checkOut, lang)],
      [f.guests[lang], done.guests],
    ];
    const message = [ui.waHello[lang], "", ...rows.map(([k, x]) => `${k}: ${x}`), `${f.name[lang]}: ${done.name}`, done.requests].join("\n").trim();
    return (
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-24">
        <div>
          <h2 ref={doneRef} tabIndex={-1} className="scroll-mt-28 text-title outline-none">
            {copy.doneTitle[lang].replace("{name}", done.name.split(" ")[0])}
          </h2>
          <p className="mt-5 max-w-[56ch] border-l-2 border-leaf pl-5">{copy.doneText[lang]}</p>
          <dl className="mt-10">
            {rows.map(([k, x]) => (
              <div key={k} className="flex justify-between gap-6 border-b border-charcoal/20 py-3">
                <dt className="text-stone">{k}</dt>
                <dd className="text-right font-serif text-xl">{x}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap gap-4">
            <a className="btn btn-leaf" href={whatsappLink(message)} target="_blank" rel="noopener">
              {copy.sendWa[lang]}
            </a>
            <button
              type="button"
              className="btn btn-line"
              onClick={() => {
                reset();
                setDone(null);
              }}
            >
              {copy.again[lang]}
            </button>
          </div>
        </div>
        <aside>
          <Photo photo={v.cover} alt={v.name[lang]} sizes="(min-width:1024px) 35vw, 100vw" className="aspect-[4/3]" />
          <h3 className="mt-6 text-sub">{copy.estimate[lang]}</h3>
          <Estimate lang={lang} slug={done.villa} from={done.checkIn} to={done.checkOut} />
        </aside>
      </div>
    );
  }

  return (
    <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-24">
      <form onSubmit={onSubmit} noValidate className="grid content-start gap-x-8 gap-y-7 sm:grid-cols-2">
        <Field label={f.checkIn[lang]} error={errors.checkIn?.message}>
          {(p) => <input {...p} type="date" min={today} {...register("checkIn")} />}
        </Field>
        <Field label={f.checkOut[lang]} error={errors.checkOut?.message}>
          {(p) => <input {...p} type="date" min={from || today} {...register("checkOut")} />}
        </Field>
        <Field label={f.villa[lang]} error={errors.villa?.message}>
          {(p) => (
            <select {...p} {...register("villa")}>
              <option value="">{copy.choose[lang]}</option>
              {villas.map((v) => (
                <option key={v.slug} value={v.slug}>
                  {v.name[lang]} ({copy.sleeps[lang]} {v.guests})
                </option>
              ))}
            </select>
          )}
        </Field>
        <Field label={f.guests[lang]} error={errors.guests?.message}>
          {(p) => (
            <select {...p} {...register("guests")}>
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          )}
        </Field>
        <Field label={f.name[lang]} error={errors.name?.message} className="sm:col-span-2">
          {(p) => <input {...p} autoComplete="name" {...register("name")} />}
        </Field>
        <Field label={f.email[lang]} error={errors.email?.message}>
          {(p) => <input {...p} type="email" autoComplete="email" {...register("email")} />}
        </Field>
        <Field label={f.phone[lang]} hint={copy.phoneHint[lang]} error={errors.phone?.message}>
          {(p) => <input {...p} type="tel" autoComplete="tel" placeholder="+62 812" {...register("phone")} />}
        </Field>
        <Field label={f.requests[lang]} error={errors.requests?.message} className="sm:col-span-2">
          {(p) => <textarea {...p} rows={3} {...register("requests")} />}
        </Field>
        <div className="sm:col-span-2">
          {failed && (
            <p role="alert" className="mb-4 border-l-2 border-[#9b3d22] pl-4 text-[#8f3419]">
              {err.send[lang]}
            </p>
          )}
          <button className="btn btn-leaf w-full sm:w-auto" disabled={isSubmitting} aria-live="polite">
            {isSubmitting && <Loader2 aria-hidden className="size-4 animate-spin" />}
            {isSubmitting ? copy.sending[lang] : copy.submit[lang]}
          </button>
          <p className="mt-4 text-sm text-stone">{ui.demo[lang]}</p>
        </div>
      </form>
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <Photo photo={(villa ?? villas[2]).cover} alt={(villa ?? villas[2]).name[lang]} sizes="(min-width:1024px) 35vw, 100vw" className="aspect-[4/3]" />
        <h2 className="mt-6 text-sub">{copy.estimate[lang]}</h2>
        <div aria-live="polite">
          <Estimate lang={lang} slug={slug} from={from} to={to} />
        </div>
        <div className="mt-10 border-t border-charcoal/25 pt-6">
          <h2 className="text-sub">{copy.direct[lang]}</h2>
          <p className="mt-2">{contact.phone}</p>
          <p className="break-all">{contact.email}</p>
          <a href={whatsappLink(ui.waHello[lang])} target="_blank" rel="noopener" className="link">
            {ui.whatsapp[lang]}
          </a>
        </div>
      </aside>
    </div>
  );
}
