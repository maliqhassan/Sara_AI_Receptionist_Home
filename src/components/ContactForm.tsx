"use client";

// The demo request form. Sends JSON to the back office (NEXT_PUBLIC_ENQUIRY_URL).
// The field names are the contract with the back office - see README.md before renaming anything.
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, AudioLines, Clock, Mail } from "lucide-react";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { EASE, Reveal, SectionHeading } from "./motion";
import { openCall } from "@/lib/call";
import { contact } from "@/lib/content";
import { site } from "@/lib/site";

const clinicTypes = ["Dermatology", "Aesthetics", "Physiotherapy", "Dental", "GP or general practice (private)", "Other specialist clinic"];
const siteCounts = ["1", "2 to 5", "More than 5"];
const MESSAGES: Record<string, string> = {
  name: "Enter your name",
  clinicName: "Enter the clinic's name",
  email: "Enter an email address like name@clinic.co.uk",
  clinicType: "Choose the type of clinic",
  consent: "Tick the box so we can reply to you",
};

const input = "h-12 w-full rounded-xl border border-line bg-white px-4 text-ink placeholder:text-muted/60 outline-none transition focus:border-signal-deep focus:ring-4 focus:ring-signal-deep/15 aria-[invalid=true]:border-red-500";

function Err({ id, text }: { id: string; text?: string }) {
  return (
    <AnimatePresence>
      {text && (
        <motion.p id={id} initial={{ opacity: 0, y: -4, height: 0 }} animate={{ opacity: 1, y: 0, height: "auto" }} exit={{ opacity: 0, height: 0 }}
          className="flex items-center gap-1.5 overflow-hidden pt-1.5 text-sm font-medium text-red-600">
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />{text}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

function Field({ label, optional, htmlFor, children, error }: { label: string; optional?: boolean; htmlFor: string; children: ReactNode; error?: string }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold text-ink">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </label>
      {children}
      <Err id={`${htmlFor}-err`} text={error} />
    </div>
  );
}

function Chips({ name, options, value, onChange, error, label }:
  { name: string; options: string[]; value: string; onChange: (v: string) => void; error?: string; label: string }) {
  return (
    <fieldset aria-describedby={error ? `${name}-err` : undefined}>
      <legend className="mb-2 text-sm font-semibold text-ink">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className={`cursor-pointer rounded-full px-4 py-2 text-sm font-medium ring-1 ring-inset transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-signal-deep
            ${value === o ? "bg-ink text-white ring-ink" : "bg-white text-ink ring-line hover:ring-signal-deep/40"}`}>
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="sr-only" />{o}
          </label>
        ))}
      </div>
      <Err id={`${name}-err`} text={error} />
    </fieldset>
  );
}

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [clinicType, setClinicType] = useState("");
  const [sites, setSites] = useState("1");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const [failure, setFailure] = useState<ReactNode>(null);

  const clear = (k: string) => errors[k] && setErrors(({ [k]: _, ...rest }) => rest);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const f = form.current!;
    const data = Object.fromEntries(new FormData(f).entries()) as Record<string, string>;
    const next: Record<string, string> = {};
    if (!data.name?.trim()) next.name = MESSAGES.name;
    if (!data.clinicName?.trim()) next.clinicName = MESSAGES.clinicName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email?.trim() ?? "")) next.email = MESSAGES.email;
    if (!clinicType) next.clinicType = MESSAGES.clinicType;
    if (!data.consent) next.consent = MESSAGES.consent;
    setErrors(next);
    setFailure(null);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      (f.querySelector(`[name="${first}"]`) as HTMLElement | null)?.focus();
      return;
    }
    const firstName = data.name.trim().split(" ")[0];
    if (data.website) { setSent(firstName); return; }                       // a bot filled the hidden field
    if (!site.enquiryUrl) {
      setFailure(<>The form isn&apos;t connected yet. Please email us at <a className="underline" href={`mailto:${site.email}`}>{site.email}</a> and we&apos;ll reply within one working day.</>);
      return;
    }
    const payload = {
      name: data.name.trim(), role: data.role?.trim() || null, clinicName: data.clinicName.trim(),
      email: data.email.trim(), phone: data.phone?.trim() || null, clinicType, sites,
      practiceSystem: data.practiceSystem?.trim() || null, message: data.message?.trim() || null,
      consent: true, page: location.pathname, sentAt: new Date().toISOString(),
    };
    setSending(true);
    try {
      const res = await fetch(site.enquiryUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error(String(res.status));
      setSent(firstName);
    } catch {
      setFailure(<>That didn&apos;t send. Please try again, or email us at <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.</>);
    } finally {
      setSending(false);
    }
  };

  const described = (k: string) => (errors[k] ? { "aria-invalid": true as const, "aria-describedby": `f-${k}-err` } : {});

  return (
    <div className="rounded-[2rem] border border-line bg-white p-6 shadow-[0_40px_80px_-50px_rgba(28,28,34,0.35)] sm:p-9">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="sent" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: EASE }}
            className="flex flex-col items-center py-14 text-center" role="status">
            <svg viewBox="0 0 64 64" className="size-20" aria-hidden="true">
              <motion.circle cx="32" cy="32" r="29" fill="none" stroke="var(--color-flare)" strokeWidth="3"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease: EASE }} />
              <motion.path d="M20 33l8 8 16-17" fill="none" stroke="var(--color-signal-deep)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, ease: EASE, delay: 0.55 }} />
            </svg>
            <h3 className="mt-6 font-display text-2xl font-bold">Thank you, {sent}.</h3>
            <p className="mt-2 max-w-sm text-muted">We&apos;ll email you within one working day to arrange your demo.</p>
          </motion.div>
        ) : (
          <motion.form key="form" ref={form} noValidate onSubmit={submit} exit={{ opacity: 0 }} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Your name" htmlFor="f-name" error={errors.name}>
                <input id="f-name" name="name" autoComplete="name" maxLength={80} className={input} onInput={() => clear("name")} {...described("name")} />
              </Field>
              <Field label="Your role" optional htmlFor="f-role">
                <input id="f-role" name="role" autoComplete="organization-title" maxLength={80} placeholder="e.g. Practice manager" className={input} />
              </Field>
            </div>
            <Field label="Clinic name" htmlFor="f-clinicName" error={errors.clinicName}>
              <input id="f-clinicName" name="clinicName" autoComplete="organization" maxLength={120} className={input} onInput={() => clear("clinicName")} {...described("clinicName")} />
            </Field>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Work email" htmlFor="f-email" error={errors.email}>
                <input id="f-email" name="email" type="email" autoComplete="email" maxLength={190} className={input} onInput={() => clear("email")} {...described("email")} />
              </Field>
              <Field label="Phone" optional htmlFor="f-phone">
                <input id="f-phone" name="phone" type="tel" autoComplete="tel" maxLength={20} className={input} />
              </Field>
            </div>
            <Chips name="clinicType" label="Type of clinic" options={clinicTypes} value={clinicType} error={errors.clinicType}
              onChange={(v) => { setClinicType(v); clear("clinicType"); }} />
            <Chips name="sites" label="Number of sites" options={siteCounts} value={sites} onChange={setSites} />
            <Field label="Booking system you use" optional htmlFor="f-system">
              <input id="f-system" name="practiceSystem" maxLength={80} placeholder="If you know it" className={input} />
            </Field>
            <Field label="Anything we should know?" optional htmlFor="f-msg">
              <textarea id="f-msg" name="message" maxLength={2000} rows={4} placeholder="e.g. we miss calls at lunchtime and after 6"
                className={`${input} h-auto py-3`} />
            </Field>
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label htmlFor="f-website">Leave this empty</label>
              <input id="f-website" name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <div>
              <label className="flex gap-3 text-sm leading-relaxed text-muted">
                <input type="checkbox" name="consent" onChange={() => clear("consent")} {...(errors.consent ? { "aria-invalid": true, "aria-describedby": "f-consent-err" } : {})}
                  className="mt-0.5 size-5 shrink-0 accent-[var(--color-signal-deep)]" />
                <span>You can contact me about this enquiry. We use these details only to reply and arrange a demo: see the <a href="/privacy" className="font-medium text-signal-deep underline">privacy notice</a>.</span>
              </label>
              <Err id="f-consent-err" text={errors.consent} />
            </div>
            <button type="submit" disabled={sending}
              className="group relative inline-flex h-14 w-full items-center justify-center overflow-hidden rounded-full bg-ink px-8 font-semibold text-white disabled:opacity-70 sm:w-auto">
              <span aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-signal transition-transform duration-500 ease-out group-hover:scale-x-100" />
              <span className="relative transition-colors duration-300 group-hover:text-ink">{sending ? "Sending…" : "Request a demo"}</span>
            </button>
            <AnimatePresence>
              {failure && (
                <motion.p role="alert" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="rounded-2xl bg-red-50 p-4 text-sm text-red-800 ring-1 ring-red-200">{failure}</motion.p>
              )}
            </AnimatePresence>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ContactCards() {
  return (
    <div className="space-y-4">
      <button type="button" onClick={openCall}
        className="group flex w-full items-start gap-4 rounded-3xl bg-ink p-6 text-left text-white transition hover:-translate-y-1">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-signal text-ink"><AudioLines className="size-5" aria-hidden="true" /></span>
        <span><span className="block font-semibold">Talk to our AI agent now</span><span className="mt-1 block text-mist">Ask how Larkspur works, out loud, right here in your browser.</span></span>
      </button>
      <a href={`mailto:${site.email}`} className="flex items-start gap-4 rounded-3xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-signal-deep/40">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-signal-deep/10 text-signal-deep"><Mail className="size-5" aria-hidden="true" /></span>
        <span><span className="block font-semibold">Email us</span><span className="mt-1 block text-muted">{site.email}</span></span>
      </a>
      <div className="rounded-3xl border border-line bg-white p-6">
        <p className="flex items-center gap-2 font-semibold"><Clock className="size-5 text-signal-deep" aria-hidden="true" />What happens next</p>
        <ol className="mt-4 space-y-3">
          {contact.next.map((t, i) => (
            <li key={t} className="flex gap-3 text-muted">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-paper text-xs font-bold text-ink">{i + 1}</span>{t}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-h" className="relative bg-white py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading id="contact-h" eyebrow={contact.eyebrow} title={contact.title} highlight={contact.highlight} intro={contact.intro} />
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal><ContactForm /></Reveal>
          <Reveal delay={0.1}><ContactCards /></Reveal>
        </div>
      </div>
    </section>
  );
}
