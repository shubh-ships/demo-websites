"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Minus, Plus } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { copy, errors as err, MAX_GUESTS, seatings } from "@/content/reservation";
import { ui } from "@/content/site";
import { isoDate, longDate } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { submitEnquiry } from "@/lib/submit";
import { useToday } from "@/lib/use-today";
import { whatsappLink } from "@/lib/whatsapp";
import { Field } from "./field";

const passed = (date: string, time: string) => {
  const now = new Date();
  if (date !== isoDate(now)) return false;
  const [h, min] = time.split(".").map(Number);
  return h * 60 + min <= now.getHours() * 60 + now.getMinutes();
};
const isMonday = (date: string) => new Date(`${date}T00:00:00`).getDay() === 1;

const schema = (lang: Lang) =>
  z
    .object({
      guests: z.number().min(1).max(MAX_GUESTS),
      date: z
        .string()
        .refine((v) => v !== "" && v >= isoDate(new Date()), err.date[lang])
        .refine((v) => !v || !isMonday(v), err.monday[lang]),
      time: z.string().min(1, err.time[lang]),
      name: z.string().trim().min(2, err.name[lang]),
      phone: z.string().refine((v) => /^(\+?62|0)8\d{7,11}$/.test(v.replace(/[\s().-]/g, "")), err.phone[lang]),
      requests: z.string().max(400, err.requests[lang]),
    })
    .check((ctx) => {
      if (ctx.value.time && passed(ctx.value.date, ctx.value.time))
        ctx.issues.push({ code: "custom", input: ctx.value.time, path: ["time"], message: err.past[lang] });
    });

type Values = z.infer<ReturnType<typeof schema>>;

const summary = (v: Values, lang: Lang): [string, string][] => [
  [copy.date[lang], longDate(v.date, lang)],
  [copy.time[lang], v.time],
  [copy.guests[lang], `${v.guests} ${v.guests === 1 ? copy.person[lang] : copy.people[lang]}`],
  [copy.name[lang], v.name],
];

const message = (v: Values, lang: Lang) =>
  [copy.waIntro[lang], "", ...summary(v, lang).map(([k, x]) => `${k}: ${x}`), v.requests].join("\n").trim();

export function ReservationForm({ lang }: { lang: Lang }) {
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
  } = useForm<Values>({ resolver, defaultValues: { guests: 2, date: "", time: "", name: "", phone: "", requests: "" } });
  const [guests, date] = useWatch({ control, name: ["guests", "date"] });

  useEffect(() => {
    const n = Number(new URLSearchParams(window.location.search).get("guests"));
    if (Number.isInteger(n) && n >= 1 && n <= MAX_GUESTS) setValue("guests", n);
  }, [setValue]);
  useEffect(() => {
    if (!done) return;
    doneRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
    doneRef.current?.focus({ preventScroll: true });
  }, [done]);

  const reserve = handleSubmit(async (values) => {
    setFailed(false);
    try {
      await submitEnquiry(values);
      setDone(values);
    } catch {
      setFailed(true);
    }
  });
  const viaWhatsApp = handleSubmit((values) => {
    window.open(whatsappLink(message(values, lang)), "_blank", "noopener");
  });

  if (done)
    return (
      <div className="bg-terra px-gutter py-14 text-milk lg:p-16">
        <h2 ref={doneRef} tabIndex={-1} className="scroll-mt-24 text-title outline-none">
          {copy.doneTitle[lang].replace("{name}", done.name.split(" ")[0])}
        </h2>
        <dl className="mt-8 border-t-2 border-milk">
          {summary(done, lang).map(([k, x]) => (
            <div key={k} className="flex justify-between gap-6 border-b-2 border-milk/40 py-4 text-lg">
              <dt>{k}</dt>
              <dd className="text-right font-bold">{x}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-[56ch]">{copy.doneText[lang]}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={whatsappLink(message(done, lang))} target="_blank" rel="noopener" className="btn btn-dark">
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
    );

  return (
    <form onSubmit={reserve} noValidate className="grid gap-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <div role="group" aria-labelledby="guests-label">
          <p id="guests-label" className="legend">
            {copy.guests[lang]}
          </p>
          <div className="flex border-2 border-espresso bg-milk">
            <button type="button" aria-label={copy.fewer[lang]} disabled={guests <= 1} onClick={() => setValue("guests", guests - 1)} className="grid h-14 w-16 place-items-center disabled:opacity-30">
              <Minus aria-hidden strokeWidth={3} />
            </button>
            <output aria-live="polite" className="grid flex-1 place-items-center border-x-2 border-espresso font-display text-2xl">
              {guests}
            </output>
            <button type="button" aria-label={copy.more[lang]} disabled={guests >= MAX_GUESTS} onClick={() => setValue("guests", guests + 1)} className="grid h-14 w-16 place-items-center disabled:opacity-30">
              <Plus aria-hidden strokeWidth={3} />
            </button>
          </div>
        </div>
        <Field label={copy.date[lang]} error={errors.date?.message}>
          {(p) => <input {...p} type="date" min={today} {...register("date")} />}
        </Field>
      </div>

      <fieldset aria-describedby={errors.time ? "time-note" : undefined}>
        <legend className="legend">{copy.time[lang]}</legend>
        <div className="grid gap-4">
          {seatings.map((s) => (
            <div key={s.name.en}>
              <p className="mb-2 text-sm">{s.name[lang]}</p>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(5rem,1fr))] gap-2">
                {s.times.map((t) => (
                  <label key={t} className="relative cursor-pointer has-disabled:cursor-not-allowed has-disabled:opacity-35">
                    <input type="radio" value={t} disabled={Boolean(today && date && passed(date, t))} {...register("time")} className="peer absolute inset-0 size-full cursor-[inherit] opacity-0" />
                    <span className="grid min-h-12 place-items-center border-2 border-espresso bg-milk font-bold tabular-nums peer-checked:bg-espresso peer-checked:text-cream peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-terra">
                      {t}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
        {errors.time && (
          <p id="time-note" role="alert" className="field-error">
            {errors.time.message}
          </p>
        )}
      </fieldset>

      <div className="grid gap-8 sm:grid-cols-2">
        <Field label={copy.name[lang]} error={errors.name?.message}>
          {(p) => <input {...p} autoComplete="name" {...register("name")} />}
        </Field>
        <Field label={copy.phone[lang]} error={errors.phone?.message}>
          {(p) => <input {...p} type="tel" autoComplete="tel" placeholder="0812" {...register("phone")} />}
        </Field>
      </div>
      <Field label={copy.requests[lang]} hint={copy.requestsHint[lang]} error={errors.requests?.message}>
        {(p) => <textarea {...p} rows={3} {...register("requests")} />}
      </Field>

      <div>
        {failed && (
          <p role="alert" className="mb-4 bg-terra p-4 font-bold text-milk">
            {err.send[lang]}
          </p>
        )}
        <div className="grid gap-3 sm:grid-cols-2">
          <button className="btn btn-terra" disabled={isSubmitting}>
            {isSubmitting && <Loader2 aria-hidden className="size-5 animate-spin" />}
            {isSubmitting ? copy.sending[lang] : copy.submit[lang]}
          </button>
          <button type="button" onClick={viaWhatsApp} className="btn btn-line">
            {copy.wa[lang]}
          </button>
        </div>
        <p className="mt-4 text-sm">{ui.demo[lang]}</p>
      </div>
    </form>
  );
}
