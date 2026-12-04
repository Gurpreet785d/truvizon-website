"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, Loader2, AlertCircle } from "lucide-react";
import { contactSchema, budgets, serviceOptions, industryOptions, type ContactInput } from "@/lib/contact-schema";
import { track } from "@/lib/track";
import { whatsappHref } from "@/lib/site";

const inputCls = "h-[52px] w-full rounded-xl border bg-white px-4 text-base text-ink outline-none transition-colors placeholder:text-ink-muted/70 focus:border-brand focus:ring-2 focus:ring-brand/20";

export function ContactForm() {
  const router = useRouter();
  const startedAt = useRef(Date.now());
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { services: [], website: "", startedAt: startedAt.current },
  });

  const onSubmit = async (data: ContactInput) => {
    setServerError(null);
    try {
      const res = await fetch("/api/contact.php", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, startedAt: startedAt.current }) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      track("generate_lead", { form: "contact", budget: data.budget, industry: data.industry });
      router.push("/thank-you");
    } catch (e) {
      setServerError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
      track("form_error", { form: "contact" });
    }
  };

  const err = (k: keyof ContactInput) => errors[k]?.message as string | undefined;
  const field = (k: keyof ContactInput) => ({ "aria-invalid": !!errors[k] || undefined, "aria-describedby": errors[k] ? `${k}-error` : undefined });
  const border = (k: keyof ContactInput) => (errors[k] ? "border-danger" : "border-line");

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2" aria-label="Enquiry form">
      <Field id="fullName" label="Full name" error={err("fullName")}>
        <input id="fullName" autoComplete="name" className={`${inputCls} ${border("fullName")}`} {...field("fullName")} {...register("fullName")} />
      </Field>
      <Field id="businessName" label="Business name" error={err("businessName")}>
        <input id="businessName" autoComplete="organization" className={`${inputCls} ${border("businessName")}`} {...field("businessName")} {...register("businessName")} />
      </Field>
      <Field id="phone" label="Phone number" error={err("phone")}>
        <input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" className={`${inputCls} ${border("phone")}`} {...field("phone")} {...register("phone")} />
      </Field>
      <Field id="email" label="Email address" error={err("email")}>
        <input id="email" type="email" autoComplete="email" className={`${inputCls} ${border("email")}`} {...field("email")} {...register("email")} />
      </Field>
      <Field id="industry" label="Industry" error={err("industry")} full>
        <select id="industry" defaultValue="" className={`${inputCls} ${border("industry")} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23171717%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:16px] bg-[right_16px_center] bg-no-repeat pr-10`} {...field("industry")} {...register("industry")}>
          <option value="" disabled>Choose your industry</option>
          {industryOptions.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </Field>

      <fieldset className="sm:col-span-2" aria-describedby={errors.services ? "services-error" : undefined}>
        <legend className="text-sm font-medium text-ink">Services you&apos;re interested in</legend>
        <Controller
          control={control}
          name="services"
          render={({ field: f }) => (
            <div className="mt-3 flex flex-wrap gap-2">
              {serviceOptions.map((o) => {
                const on = f.value.includes(o);
                return (
                  <label key={o} className={`inline-flex h-11 cursor-pointer items-center rounded-full border px-4 text-sm font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand ${on ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:border-ink"}`}>
                    <input type="checkbox" className="sr-only" checked={on} onChange={() => f.onChange(on ? f.value.filter((v) => v !== o) : [...f.value, o])} onBlur={f.onBlur} />
                    {o}
                  </label>
                );
              })}
            </div>
          )}
        />
        {errors.services && <p id="services-error" className="mt-2 text-[13px] font-medium text-danger">{errors.services.message}</p>}
      </fieldset>

      <fieldset className="sm:col-span-2" aria-describedby={errors.budget ? "budget-error" : undefined}>
        <legend className="text-sm font-medium text-ink">Monthly marketing budget</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {budgets.map((b) => (
            <label key={b} className="inline-flex h-11 cursor-pointer items-center rounded-full border border-line bg-white px-4 text-sm font-medium text-ink transition-colors hover:border-ink has-[:checked]:border-brand has-[:checked]:bg-brand has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand">
              <input type="radio" value={b} className="sr-only" {...register("budget")} />
              {b}
            </label>
          ))}
        </div>
        {errors.budget && <p id="budget-error" className="mt-2 text-[13px] font-medium text-danger">{errors.budget.message}</p>}
      </fieldset>

      <Field id="goals" label="Business goals" error={err("goals")} full>
        <textarea id="goals" rows={5} placeholder="What would you like to achieve in the next 6–12 months?" className={`${inputCls} ${border("goals")} h-auto py-3.5`} {...field("goals")} {...register("goals")} />
      </Field>

      {/* Honeypot (hidden from people and assistive tech) */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {serverError && (
        <div role="alert" className="flex items-start gap-3 rounded-2xl border border-danger/30 bg-danger/5 p-4 text-[15px] text-danger sm:col-span-2">
          <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden />
          <p>
            {serverError}{" "}
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="font-semibold underline">Message us on WhatsApp</a>
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" disabled={isSubmitting} className="group inline-flex h-[58px] items-center gap-3 rounded-full bg-brand pl-7 pr-1.5 text-base font-semibold text-white transition-colors hover:bg-brand-violet disabled:opacity-80">
          {isSubmitting ? "Sending…" : "Send enquiry"}
          <span className="grid size-[46px] place-items-center rounded-full bg-white text-brand transition-transform duration-300 group-hover:rotate-45">
            {isSubmitting ? <Loader2 className="size-[18px] animate-spin" aria-hidden /> : <ArrowUpRight className="size-[18px]" aria-hidden />}
          </span>
        </button>
        <p className="text-[13px] text-ink-muted">We reply within one working day. Your details stay private.</p>
      </div>
    </form>
  );
}

function Field({ id, label, error, full, children }: { id: string; label: string; error?: string; full?: boolean; children: React.ReactNode }) {
  return (
    <div className={`grid content-start gap-2 ${full ? "sm:col-span-2" : ""}`}>
      <label htmlFor={id} className="text-sm font-medium text-ink">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="text-[13px] font-medium text-danger">{error}</p>}
    </div>
  );
}
