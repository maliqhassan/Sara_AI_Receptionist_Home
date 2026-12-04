"use client";

import { motion, useScroll, useTransform } from "motion/react";
import {
  BadgeCheck, CalendarDays, Clock, FileText, HelpCircle, Lock, MapPin, MessageSquare, Moon, Phone, Repeat,
  Server, ShieldCheck, Trash2, type LucideIcon,
} from "lucide-react";
import { useRef } from "react";
import { Counter, Marquee, Reveal, SectionHeading, SpotlightCard, Stagger, StaggerItem } from "../motion";
import { askedAbout, clinicTypes, features, meet } from "@/lib/content";

export const icons: Record<string, LucideIcon> = {
  clock: Clock, calendar: CalendarDays, message: MessageSquare, shield: ShieldCheck, repeat: Repeat, help: HelpCircle,
  phone: Phone, moon: Moon, badge: BadgeCheck, server: Server, map: MapPin, lock: Lock, trash: Trash2, file: FileText,
};

/* Two moving strips: what callers ring about, then the kinds of clinic, in big outlined type. */
export function Strips() {
  return (
    <section aria-label="What Iris handles, and who for" className="relative border-y border-white/5 bg-ink-2 py-10 sm:py-12">
      <p className="container-x mb-6 text-sm text-mist">Patients ring about</p>
      <Marquee items={askedAbout} speed={45}
        itemClassName="mr-3 rounded-full bg-white/5 px-5 py-2.5 text-base font-medium text-white/85 ring-1 ring-inset ring-white/10" />
      <Marquee items={clinicTypes} reverse speed={60} outlined className="mt-8 [--stroke:rgba(143,136,255,0.55)]"
        itemClassName="mr-12 font-display text-5xl font-bold tracking-tight sm:text-7xl" />
    </section>
  );
}

/* A 24-hour strip of calls: when patients actually ring (an illustration, labelled as such). */
const dayCalls = [6.9, 7.4, 7.8, 8.1, 8.4, 8.6, 8.9, 9.3, 9.8, 10.4, 11.2, 12.1, 12.4, 12.7, 13.1, 13.5, 14.2, 15.1,
  15.8, 16.6, 17.2, 17.6, 18.1, 18.4, 18.9, 19.3, 19.8, 20.4, 21.2, 21.9];
function DayStrip() {
  return (
    <div className="relative">
      <div className="relative h-28 rounded-2xl bg-white/[0.03] ring-1 ring-inset ring-white/10">
        <div className="absolute inset-y-0 rounded-xl bg-signal/10 ring-1 ring-inset ring-signal/30" style={{ left: `${(9 / 24) * 100}%`, width: `${(8 / 24) * 100}%` }}>
          <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs text-signal-2">Front desk open</span>
        </div>
        {dayCalls.map((h, i) => {
          const open = h >= 9 && h < 17;
          return (
            <motion.span key={i} aria-hidden="true" className={`absolute bottom-4 top-4 w-[3px] origin-bottom rounded-full ${open ? "bg-signal" : "bg-flare"}`}
              style={{ left: `${(h / 24) * 100}%` }}
              initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.03, ease: [0.22, 1, 0.36, 1] }} />
          );
        })}
      </div>
      <div className="mt-2 flex justify-between text-xs tabular-nums text-mist">
        {["00:00", "06:00", "12:00", "18:00", "24:00"].map((t) => <span key={t}>{t}</span>)}
      </div>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-mist">
        <span className="flex items-center gap-2"><i className="size-2 rounded-full bg-signal" />Desk could answer</span>
        <span className="flex items-center gap-2"><i className="size-2 rounded-full bg-flare" />Desk closed: Iris answers</span>
      </div>
    </div>
  );
}

/* Meet Iris: what she is, four cards, and a parallax visual with a floating stat badge. */
export function Meet() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [30, -90]);
  return (
    <section id="meet" aria-labelledby="meet-h" className="relative overflow-hidden bg-paper py-24 sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-light [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" />
      <div className="container-x relative grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <div>
          <SectionHeading id="meet-h" eyebrow={meet.eyebrow} title={meet.title} highlight={meet.highlight} intro={meet.intro} />
          <Stagger className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {meet.cards.map((c) => {
              const Icon = icons[c.icon];
              return (
                <StaggerItem key={c.title}
                  className="rounded-3xl border border-line bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-signal-deep/40 hover:shadow-[0_20px_40px_-20px_rgba(79,70,200,0.35)]">
                  <span className="grid size-10 place-items-center rounded-xl bg-signal-deep/10 text-signal-deep"><Icon className="size-5" aria-hidden="true" /></span>
                  <h3 className="mt-4 text-lg font-semibold">{c.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted">{c.text}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
        <div ref={ref} className="relative mb-12">
          <motion.div style={{ y }} className="relative overflow-hidden rounded-[2.5rem] bg-blueprint p-6 shadow-[0_40px_80px_-40px_rgba(15,14,41,0.6)] sm:p-9">
            <div aria-hidden="true" className="absolute -right-20 -top-20 size-72 rounded-full bg-signal/25 blur-[90px]" />
            <p className="relative font-display text-2xl font-bold leading-tight text-white sm:text-3xl">Patients ring when it suits them, not when you&apos;re open.</p>
            <p className="relative mt-3 text-mist">Before work, at lunch and in the evening. Many won&apos;t leave a voicemail.</p>
            <div className="relative mt-12"><DayStrip /></div>
            <p className="relative mt-6 text-xs text-mist/80">An illustration of a typical pattern, not a real clinic&apos;s calls.</p>
          </motion.div>
          <motion.div style={{ y: badgeY }}
            className="absolute -bottom-16 right-4 rounded-3xl bg-white p-5 shadow-[0_30px_60px_-25px_rgba(15,14,41,0.45)] ring-1 ring-line sm:right-8">
            <p className="font-display text-4xl font-bold text-ink"><Counter value={47} prefix="0:" /></p>
            <p className="mt-1 max-w-[12rem] text-sm text-muted">{meet.badge.label}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* What Iris does: spotlight cards, each with a real line Iris says. */
export function Features() {
  return (
    <section id="features" aria-labelledby="features-h" className="relative bg-white py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading id="features-h" eyebrow={features.eyebrow} title={features.title} highlight={features.highlight} intro={features.intro} />
        <Stagger className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.items.map((f) => {
            const Icon = icons[f.icon];
            return (
              <StaggerItem key={f.title} className="h-full">
                <SpotlightCard tone="light"
                  className="flex h-full flex-col rounded-3xl border border-line bg-paper/60 p-6 transition-[border-color,box-shadow] duration-300 hover:border-signal-deep/40 hover:shadow-[0_24px_50px_-24px_rgba(79,70,200,0.4)] sm:p-7">
                  <span className="grid size-12 place-items-center rounded-2xl bg-ink text-signal"><Icon className="size-6" aria-hidden="true" /></span>
                  <h3 className="mt-6 text-xl font-semibold">{f.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{f.text}</p>
                  <p className="mt-6 rounded-2xl rounded-bl-md bg-white p-4 text-[0.95rem] leading-snug text-ink ring-1 ring-line">
                    <span className="mb-1 block text-xs font-semibold text-signal-deep">Iris</span>“{f.line}”
                  </p>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

export { Reveal };
