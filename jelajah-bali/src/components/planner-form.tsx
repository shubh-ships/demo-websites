"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { destination, destinations } from "@/content/destinations";
import { packageBySlug } from "@/content/packages";
import { budgets, copy, errors as err } from "@/content/planner";
import { ui } from "@/content/site";
import { isoDate, longDate } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { submitEnquiry } from "@/lib/submit";
import { useToday } from "@/lib/use-today";
import { whatsappLink } from "@/lib/whatsapp";
import { Field } from "./field";

const schema = (lang: Lang) =>
  z.object({
    destination: z.string().min(1, err.destination[lang]),
    date: z.string().refine((v) => v > isoDate(new Date()), err.date[lang]),
    travellers: z.string().refine((v) => /^\d+$/.test(v) && Number(v) >= 1 && Number(v) <= 30, err.travellers[lang]),
    budget: z.string().min(1, err.budget[lang]),
    name: z.string().trim().min(2, err.name[lang]),
    email: z.email(err.email[lang]),
    whatsapp: z.string().refine((v) => /^\d{9,15}$/.test(v.replace(/[\s()+.-]/g, "")), err.whatsapp[lang]),
    notes: z.string().max(800, err.notes[lang]),
  });

type Values = z.infer<ReturnType<typeof schema>>;

export function PlannerForm({ lang }: { lang: Lang }) {
  const tomorrow = useToday(1);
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
  } = useForm<Values>({ resolver, defaultValues: { destination: "", date: "", travellers: "2", budget: "", name: "", email: "", whatsapp: "", notes: "" } });
  const draft = useWatch({ control });

  // "Enquire" buttons arrive as /plan?package=ubud-unhurried, destination links as /plan?destination=ubud
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const pack = packageBySlug(q.get("package"));
    const slug = pack?.destinations[0] ?? q.get("destination");
    if (destination(slug)) setValue("destination", slug!);
    if (pack) setValue("notes", `${copy.about[lang]}: ${pack.title[lang]}.`);
  }, [setValue, lang]);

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

  const rows = (v: Partial<Values>): [string, string][] => [
    [copy.destination[lang], v.destination === "surprise" ? copy.surprise[lang] : (destination(v.destination)?.name ?? "")],
    [copy.date[lang], v.date ? longDate(v.date, lang) : ""],
    [copy.travellers[lang], v.travellers ?? ""],
    [copy.budget[lang], budgets.find((b) => b.slug === v.budget)?.name[lang] ?? ""],
  ];

  if (done) {
    const message = [ui.waHello[lang], "", ...rows(done).map(([k, x]) => `${k}: ${x}`), `${copy.name[lang]}: ${done.name}`, done.notes].join("\n").trim();
    return (
      <div className="px-gutter py-14 lg:py-24">
        <h2 ref={doneRef} tabIndex={-1} className="max-w-[16ch] scroll-mt-24 text-title outline-none">
          {copy.doneTitle[lang].replace("{name}", done.name.split(" ")[0])}
        </h2>
        <p className="read mt-5 max-w-[58ch]">{copy.doneText[lang]}</p>
        <dl className="mt-8 grid max-w-4xl gap-x-10 border-t border-ink sm:grid-cols-2">
          {rows(done).map(([k, x]) => (
            <div key={k} className="border-b border-ink/25 py-4">
              <dt className="text-sm text-muted">{k}</dt>
              <dd className="text-xl font-semibold">{x}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={whatsappLink(message)} target="_blank" rel="noopener" className="btn btn-palm">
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
  }

  return (
    <div className="grid gap-12 px-gutter py-12 lg:grid-cols-[1.7fr_1fr] lg:gap-20 lg:py-24">
      <form onSubmit={onSubmit} noValidate className="grid gap-12">
        <fieldset className="grid gap-6 sm:grid-cols-2">
          <legend className="mb-5 text-sub font-bold tracking-[-0.035em]">{copy.trip[lang]}</legend>
          <Field label={copy.destination[lang]} error={errors.destination?.message}>
            {(p) => (
              <select {...p} className="chevron" {...register("destination")}>
                <option value="">{copy.open[lang]}</option>
                {destinations.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name}
                  </option>
                ))}
                <option value="surprise">{copy.surprise[lang]}</option>
              </select>
            )}
          </Field>
          <Field label={copy.date[lang]} error={errors.date?.message}>
            {(p) => <input {...p} type="date" min={tomorrow} {...register("date")} />}
          </Field>
          <Field label={copy.travellers[lang]} error={errors.travellers?.message}>
            {(p) => <input {...p} type="number" inputMode="numeric" min={1} max={30} {...register("travellers")} />}
          </Field>
          <Field label={copy.budget[lang]} error={errors.budget?.message}>
            {(p) => (
              <select {...p} className="chevron" {...register("budget")}>
                <option value="">{copy.open[lang]}</option>
                {budgets.map((b) => (
                  <option key={b.slug} value={b.slug}>
                    {b.name[lang]}
                  </option>
                ))}
              </select>
            )}
          </Field>
          <Field label={copy.notes[lang]} hint={copy.notesHint[lang]} error={errors.notes?.message} className="sm:col-span-2">
            {(p) => <textarea {...p} rows={4} {...register("notes")} />}
          </Field>
        </fieldset>
        <fieldset className="grid gap-6 sm:grid-cols-2">
          <legend className="mb-5 text-sub font-bold tracking-[-0.035em]">{copy.you[lang]}</legend>
          <Field label={copy.name[lang]} error={errors.name?.message} className="sm:col-span-2">
            {(p) => <input {...p} autoComplete="name" {...register("name")} />}
          </Field>
          <Field label={copy.email[lang]} error={errors.email?.message}>
            {(p) => <input {...p} type="email" autoComplete="email" {...register("email")} />}
          </Field>
          <Field label={copy.whatsapp[lang]} hint={copy.whatsappHint[lang]} error={errors.whatsapp?.message}>
            {(p) => <input {...p} type="tel" autoComplete="tel" placeholder="+62" {...register("whatsapp")} />}
          </Field>
        </fieldset>
        <div>
          {failed && (
            <p role="alert" className="mb-4 rounded-md border border-[#b3261e] p-4 font-semibold text-[#9f1f18]">
              {err.send[lang]}
            </p>
          )}
          <button className="btn btn-palm !min-h-14 w-full text-lg sm:w-auto sm:!px-10" disabled={isSubmitting}>
            {isSubmitting && <Loader2 aria-hidden className="size-5 animate-spin" />}
            {isSubmitting ? copy.sending[lang] : copy.submit[lang]}
          </button>
          <p className="mt-3 text-sm text-muted">{ui.demo[lang]}</p>
        </div>
      </form>
      <aside className="hidden self-start bg-beige p-8 lg:sticky lg:top-24 lg:block">
        <h2 className="text-sub">{copy.draft[lang]}</h2>
        <dl className="mt-4">
          {rows(draft).map(([k, x]) => (
            <div key={k} className="border-t border-ink/25 py-3">
              <dt className="text-sm text-ink/75">{k}</dt>
              <dd className={x ? "text-lg font-semibold" : "text-lg text-ink/70"}>{x || copy.open[lang]}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  );
}
