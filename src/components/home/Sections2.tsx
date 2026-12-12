"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Counter, EASE, Magnetic, Reveal, SectionHeading, SplitText, SpotlightCard, Stagger, StaggerItem } from "../motion";
import { TalkButton } from "../TalkButton";
import { icons } from "./Sections1";
import { cases, cta, faqs, how, plans, portal, why } from "@/lib/content";

/* How it works: the line fills as you scroll and each step lights up as it's reached. */
export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 55%"] });
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [lit, setLit] = useState(-1);
  useMotionValueEvent(scrollYProgress, "change", (p) => setLit(Math.min(how.steps.length - 1, Math.floor(p * how.steps.length + 0.25) - (p === 0 ? 1 : 0))));

  return (
    <section id="how" aria-labelledby="how-h" className="relative bg-paper py-24 sm:py-32">
      <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading id="how-h" eyebrow={how.eyebrow} title={how.title} highlight={how.highlight} intro={how.intro} />
          <Reveal delay={0.25}><div className="mt-8"><Magnetic variant="dark" href="/demo">Book a demo</Magnetic></div></Reveal>
        </div>
        <div ref={ref} className="relative">
          <div aria-hidden="true" className="absolute bottom-6 left-[19px] top-6 sm:left-[27px] w-[2px] rounded-full bg-line">
            <motion.div style={{ scaleY: fill }} className="h-full w-full origin-top rounded-full bg-gradient-to-b from-signal-deep via-signal to-flare" />
          </div>
          <ol className="space-y-6">
            {how.steps.map((s, i) => {
              const on = i <= lit;
              return (
                <li key={s.title} className="relative flex gap-3 sm:gap-6">
                  <span className={`relative z-10 grid size-10 shrink-0 sm:size-14 place-items-center rounded-2xl font-display text-lg font-bold transition-all duration-500
                    ${on ? "bg-ink text-signal shadow-[0_10px_30px_-8px_rgba(79,70,200,0.6)]" : "bg-white text-muted ring-1 ring-line"}`}>
                    {i + 1}
                  </span>
                  <div className={`relative flex-1 overflow-hidden rounded-3xl border bg-white p-6 transition-all duration-500 sm:p-7
                    ${on ? "border-signal-deep/30 shadow-[0_24px_50px_-28px_rgba(79,70,200,0.45)]" : "border-line"}`}>
                    <span aria-hidden="true" className={`absolute -right-2 -top-6 font-display text-[6.5rem] font-bold leading-none text-outline ${on ? "[--stroke:rgba(79,70,200,0.35)]" : "[--stroke:#e3e2ef]"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="relative text-sm font-semibold text-signal-deep">Step {i + 1}</p>
                    <h3 className="relative mt-1.5 text-xl font-semibold sm:text-2xl">{s.title}</h3>
                    <p className="relative mt-2 max-w-md leading-relaxed text-muted">{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* Your portal: the real portal screenshot, with parallax and a floating badge. */
export function Portal() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [40, -60]);
  return (
    <section id="portal" aria-labelledby="portal-h" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="container-x grid grid-cols-1 items-center gap-16 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading id="portal-h" eyebrow={portal.eyebrow} title={portal.title} highlight={portal.highlight} intro={portal.intro} />
          <Stagger as="ul" className="mt-10 space-y-3">
            {portal.points.map((p) => (
              <StaggerItem as="li" key={p.title} className="flex gap-4 rounded-2xl border border-line bg-paper/60 p-4">
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-flare/20 text-flare-deep"><Check className="size-4" aria-hidden="true" /></span>
                <div><h3 className="font-semibold">{p.title}</h3><p className="mt-0.5 text-muted">{p.text}</p></div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <div ref={ref} className="relative">
          <motion.figure style={{ y }} className="m-0">
            <div className="overflow-hidden rounded-[2rem] bg-white shadow-[0_50px_100px_-40px_rgba(15,14,41,0.45)] ring-1 ring-line">
              <div aria-hidden="true" className="flex gap-1.5 border-b border-line bg-paper px-4 py-3"><i className="size-2.5 rounded-full bg-line" /><i className="size-2.5 rounded-full bg-line" /><i className="size-2.5 rounded-full bg-line" /></div>
              <picture>
                <source media="(max-width: 700px)" srcSet="/images/dashboard-today-small.webp" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/dashboard-today.webp" width={2720} height={1720} loading="lazy" decoding="async" className="block h-auto w-full"
                  alt="The clinic portal: today's calls on a timeline across opening hours, two messages waiting, and calls for the last seven days." />
              </picture>
            </div>
            <figcaption className="mt-4 text-sm text-muted">{portal.caption}</figcaption>
          </motion.figure>
          <motion.div style={{ y: badgeY }} aria-hidden="true"
            className="absolute -top-6 right-4 flex items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-white shadow-2xl sm:-right-6">
            <span className="relative flex size-2.5"><span className="absolute inline-flex size-full rounded-full bg-flare animate-ping-soft" /><span className="relative size-2.5 rounded-full bg-flare" /></span>
            <span className="text-sm font-semibold">Updated as each call ends</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* Why us / patient data: dark section, spotlight cards and a stats band. */
export function Why() {
  return (
    <section id="data" aria-labelledby="data-h" className="relative overflow-hidden bg-blueprint py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 size-[560px] rounded-full bg-signal/15 blur-[120px] animate-drift-2" />
      <div className="container-x relative">
        <SectionHeading id="data-h" tone="dark" eyebrow={why.eyebrow} title={why.title} highlight={why.highlight} intro={why.intro} />
        <Stagger className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {why.items.map((it) => {
            const Icon = icons[it.icon];
            return (
              <StaggerItem key={it.title} className="h-full">
                <SpotlightCard className="h-full rounded-3xl bg-ink-2 p-6 ring-1 ring-white/10 sm:p-7">
                  <span className="grid size-11 place-items-center rounded-xl bg-signal/15 text-signal"><Icon className="size-5" aria-hidden="true" /></span>
                  <h3 className="mt-5 text-lg font-semibold text-white">{it.title}</h3>
                  <p className="mt-2 leading-relaxed text-mist">{it.text}</p>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </Stagger>
        <Reveal delay={0.1}>
          <dl className="mt-6 grid grid-cols-2 overflow-hidden rounded-3xl bg-white/[0.03] ring-1 ring-white/10 lg:grid-cols-4">
            {why.stats.map((s, i) => (
              <div key={s.label} className={`p-6 sm:p-8 ${i % 2 ? "border-l border-white/10" : ""} ${i > 1 ? "border-t border-white/10 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-4xl font-bold text-white sm:text-5xl"><Counter value={s.value} suffix={s.suffix} /></dd>
                <dd className="mt-2 text-sm text-mist">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

/* Calls Iris handles: a bento grid; each tile opens the example call in a lightbox. */
const tileStyle = [
  "bg-ink text-white",
  "bg-signal-deep text-white",
  "bg-white text-ink ring-1 ring-line",
  "bg-white text-ink ring-1 ring-line",
  "bg-[#e9e7ff] text-ink",
  "bg-ink-2 text-white",
];
export function Cases() {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const item = open === null ? null : cases.items[open];

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % cases.items.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + cases.items.length) % cases.items.length));
    };
    document.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", key); document.body.style.overflow = ""; };
  }, [open]);
  useEffect(() => { if (open === null) opener.current?.focus(); }, [open]);

  return (
    <section id="calls" aria-labelledby="calls-h" className="relative bg-paper py-24 sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-light [mask-image:linear-gradient(to_bottom,transparent,#000_30%,#000_70%,transparent)]" />
      <div className="container-x relative">
        <SectionHeading id="calls-h" eyebrow={cases.eyebrow} title={cases.title} highlight={cases.highlight} intro={cases.intro} />
        <Stagger className="mt-14 grid grid-cols-1 auto-rows-[minmax(190px,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cases.items.map((c, i) => {
            const dark = i === 0 || i === 1 || i === 5;
            return (
              <StaggerItem key={c.title}
                className={`${c.size === "big" ? "sm:col-span-2 lg:row-span-2" : c.size === "wide" ? "sm:col-span-2 lg:col-span-4" : ""}`}>
                <button type="button" onClick={(e) => { opener.current = e.currentTarget; setOpen(i); }}
                  className={`group relative flex h-full w-full flex-col overflow-hidden rounded-3xl p-6 text-left transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(15,14,41,0.5)] sm:p-7 ${tileStyle[i]}`}>
                  {c.size === "big" && <div aria-hidden="true" className="absolute inset-0 bg-blueprint opacity-60" />}
                  <span className={`relative w-fit rounded-full px-3 py-1 text-xs font-semibold ${dark ? "bg-white/10 text-signal-2" : "bg-signal-deep/10 text-signal-deep"}`}>{c.tag}</span>
                  <h3 className={`relative mt-4 font-display font-bold ${c.size === "big" ? "text-3xl sm:text-4xl" : "text-xl"}`}>{c.title}</h3>
                  {c.size === "big" ? (
                    <ol aria-hidden="true" className="relative mt-auto flex flex-col gap-2.5 pt-8">
                      {c.lines.slice(0, 4).map(([who, text], k) => (
                        <li key={k} className={`max-w-[85%] rounded-2xl px-4 py-2.5 leading-snug ${who === "agent"
                          ? "self-start rounded-bl-md bg-signal/15 text-white ring-1 ring-inset ring-signal/25" : "self-end rounded-br-md bg-white/10 text-white/85"}`}>{text}</li>
                      ))}
                    </ol>
                  ) : (
                    <p className={`relative mt-auto pt-6 text-[0.95rem] leading-snug ${dark ? "text-white/75" : "text-muted"}`}>
                      “{c.lines[c.lines.length - 1][1]}”
                    </p>
                  )}
                  <span className={`relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${dark ? "text-signal-2" : "text-signal-deep"}`}>
                    Read the call <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </button>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>

      <AnimatePresence>
        {item && (
          <motion.div className="fixed inset-0 z-[70] flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-ink/80 backdrop-blur-sm" onClick={() => setOpen(null)} aria-hidden="true" />
            <motion.div role="dialog" aria-modal="true" aria-labelledby="case-title" key={open}
              initial={{ y: 30, scale: 0.96, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="relative max-h-[90svh] w-full max-w-lg overflow-y-auto rounded-[2rem] bg-ink-2 p-6 text-white ring-1 ring-white/10 sm:p-8">
              <div className="flex items-start gap-4">
                <div>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-signal-2">{item.tag}</span>
                  <h3 id="case-title" className="mt-3 font-display text-2xl font-bold">{item.title}</h3>
                </div>
                <button ref={closeRef} type="button" onClick={() => setOpen(null)} aria-label="Close"
                  className="ml-auto grid size-10 shrink-0 place-items-center rounded-full text-mist hover:bg-white/10 hover:text-white">
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>
              <ol className="mt-6 flex flex-col gap-3">
                {item.lines.map(([who, text], i) => (
                  <motion.li key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.12, duration: 0.4, ease: EASE }}
                    className={`max-w-[88%] rounded-2xl px-4 py-3 leading-snug ${who === "agent" ? "self-start rounded-bl-md bg-signal/15 ring-1 ring-inset ring-signal/25" : "self-end rounded-br-md bg-white/10"}`}>
                    <span className="mb-0.5 block text-xs font-semibold text-signal-2/80">{who === "agent" ? "Iris" : "Caller"}</span>{text}
                  </motion.li>
                ))}
              </ol>
              <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                <button type="button" onClick={() => setOpen((o) => ((o! - 1 + cases.items.length) % cases.items.length))}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-mist hover:bg-white/10 hover:text-white">
                  <ArrowLeft className="size-4" aria-hidden="true" />Previous
                </button>
                <span className="text-xs text-mist">{open! + 1} of {cases.items.length}</span>
                <button type="button" onClick={() => setOpen((o) => ((o! + 1) % cases.items.length))}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-mist hover:bg-white/10 hover:text-white">
                  Next<ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* Plans (shared by the home page and the pricing page). */
export function Plans({ full = false }: { full?: boolean }) {
  return (
    <Stagger className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      {plans.map((p) => (
        <StaggerItem key={p.name} className="h-full">
          <div className={`relative flex h-full flex-col rounded-3xl p-7 sm:p-8 ${p.featured
            ? "bg-ink text-white shadow-[0_40px_80px_-40px_rgba(79,70,200,0.7)] ring-1 ring-signal/40"
            : "border border-line bg-white transition duration-300 hover:-translate-y-1 hover:border-signal-deep/40"}`}>
            {p.featured && <div aria-hidden="true" className="absolute inset-0 rounded-3xl bg-blueprint opacity-50" />}
            <div className="relative flex items-center gap-3">
              <h3 className="text-xl font-semibold">{p.name}</h3>
              {p.featured && <span className="rounded-full bg-flare px-2.5 py-0.5 text-xs font-bold text-ink">Most clinics</span>}
            </div>
            <p className={`relative mt-2 ${p.featured ? "text-mist" : "text-muted"}`}>{p.for}</p>
            <p className="relative mt-6 flex items-baseline gap-2 font-display">
              <span className="text-5xl font-bold">{p.price}</span>
              {p.per && <span className={p.featured ? "text-mist" : "text-muted"}>{p.per}</span>}
            </p>
            <p className={`relative mt-2 font-semibold ${p.featured ? "text-signal-2" : "text-signal-deep"}`}>{p.calls}</p>
            <ul className={`relative mt-6 space-y-3 border-t pt-6 ${p.featured ? "border-white/10" : "border-line"}`}>
              {(full ? p.features : p.features.slice(0, 3)).map((f) => (
                <li key={f} className="flex gap-3">
                  <Check className={`mt-0.5 size-5 shrink-0 ${p.featured ? "text-flare" : "text-flare-deep"}`} aria-hidden="true" />
                  <span className={p.featured ? "text-white/85" : "text-ink/80"}>{f}</span>
                </li>
              ))}
            </ul>
            <div className="relative mt-auto pt-8">
              <Magnetic variant={p.featured ? "flare" : "dark"} href={full ? "/demo" : "/pricing"} className="w-full">
                {full ? p.cta : "See what's included"}
              </Magnetic>
            </div>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function PricingTeaser() {
  return (
    <section id="pricing" aria-labelledby="pricing-h" className="relative bg-white py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading id="pricing-h" eyebrow="Pricing" title="Simple monthly plans." highlight={["monthly"]}
          intro="Set-up done for you, no long contract. Prices exclude VAT." />
        <div className="mt-14"><Plans /></div>
      </div>
    </section>
  );
}

/* Questions: an accordion that opens smoothly. */
export function Accordion({ items, search = "" }: { items: string[][]; search?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  const q = search.trim().toLowerCase();
  const shown = items.map((it, i) => [it, i] as const).filter(([[a, b]]) => !q || `${a} ${b}`.toLowerCase().includes(q));
  if (!shown.length) return <p className="py-8 text-muted">No questions match &ldquo;{search}&rdquo;. Try another word, or ask our AI agent.</p>;
  return (
    <ul className="divide-y divide-line border-y border-line">
      {shown.map(([[question, answer], i]) => {
        const isOpen = open === i;
        return (
          <li key={question}>
            <h3>
              <button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center gap-6 py-6 text-left font-display text-lg font-semibold sm:text-xl">
                {question}
                <span className={`ml-auto grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-300 ${isOpen ? "bg-ink text-signal" : "bg-paper text-ink"}`}>
                  <ChevronDown className={`size-5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div id={`faq-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }} className="overflow-hidden">
                  <p className="max-w-2xl pb-6 text-lg leading-relaxed text-muted">{answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-h" className="relative bg-paper py-24 sm:py-32">
      <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading id="faq-h" eyebrow="Questions" title="Questions clinics ask us." highlight={["ask", "us."]}
            intro="Something else? Ask our AI agent out loud. It knows how Larkspur works." />
          <Reveal delay={0.2}><div className="mt-8"><TalkButton variant="dark" label="Ask our AI agent" /></div></Reveal>
        </div>
        <Reveal><Accordion items={faqs} /></Reveal>
      </div>
    </section>
  );
}

/* The closing banner. */
export function CtaBanner() {
  return (
    <section aria-labelledby="cta-h" className="bg-paper pb-24 sm:pb-32">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-blueprint px-6 py-16 text-center sm:px-12 sm:py-20">
            <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-20 size-80 rounded-full bg-signal/30 blur-[100px] animate-drift" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-10 size-80 rounded-full bg-flare/20 blur-[100px] animate-drift-2" />
            <SplitText id="cta-h" text={cta.title} highlight={cta.highlight}
              className="relative mx-auto max-w-3xl font-display text-3xl font-bold text-white sm:text-5xl lg:text-6xl" />
            <p className="relative mx-auto mt-5 max-w-xl text-lg text-mist">{cta.text}</p>
            <div className="relative mt-9 flex flex-wrap justify-center gap-3">
              <Magnetic variant="flare" size="lg" href="/demo">Book a demo</Magnetic>
              <TalkButton variant="ghost" size="lg" label="Talk to Larkspur now" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
