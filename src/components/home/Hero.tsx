"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { CalendarCheck, Check, Clock } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Counter, EASE, Eyebrow, Magnetic, Reveal, SplitText, SpotlightCard } from "../motion";
import { TalkButton } from "../TalkButton";
import { hero, heroCall } from "@/lib/content";

/* Sound waves behind the hero: each line draws itself, then the whole voice "breathes".
   Built once from a few sine waves under an envelope, so it looks like a voice rather than a test tone. */
const W = 1440, MID = 600;
const waves = [
  { amp: 120, f: 0.012, ph: 0, op: 0.55, w: 2, c: "var(--color-signal)" },
  { amp: 90, f: 0.017, ph: 1.4, op: 0.38, w: 1.5, c: "var(--color-signal-2)" },
  { amp: 150, f: 0.008, ph: 2.6, op: 0.28, w: 1.5, c: "var(--color-signal)" },
  { amp: 70, f: 0.022, ph: 4.1, op: 0.45, w: 1.5, c: "var(--color-flare)" },
  { amp: 40, f: 0.03, ph: 0.7, op: 0.25, w: 1, c: "var(--color-signal-2)" },
].map((wv) => {
  let d = "";
  for (let x = 0; x <= W; x += 8) {
    const env = 0.12 + 0.88 * Math.exp(-(((x - 980) / 360) ** 2));
    const y = MID + env * wv.amp * Math.sin(x * wv.f + wv.ph) * Math.cos(x * 0.0021 + wv.ph * 0.3);
    d += `${x ? "L" : "M"}${x} ${y.toFixed(1)}`;
  }
  return { ...wv, d };
});
const ticks = Array.from({ length: 72 }, (_, i) => {
  const x = 20 + i * 20;
  const env = 0.1 + 0.9 * Math.exp(-(((x - 980) / 330) ** 2));
  return { x, h: 6 + env * (40 + 30 * Math.abs(Math.sin(i * 1.7))) };
});

function HeroWaves() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 50, damping: 20 }), y = useSpring(my, { stiffness: 50, damping: 20 });
  useEffect(() => {
    if (reduce) return;
    const move = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * -24);
      my.set((e.clientY / window.innerHeight - 0.5) * -16);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, mx, my]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -left-40 top-10 size-[560px] rounded-full bg-signal/20 blur-[120px] animate-drift" />
      <div className="absolute -bottom-40 right-0 size-[520px] rounded-full bg-flare/15 blur-[120px] animate-drift-2" />
      <div className="absolute inset-y-0 w-[28vw] -skew-x-12 bg-gradient-to-r from-transparent via-signal/10 to-transparent animate-beam" />
      <motion.svg style={{ x, y }} viewBox={`0 0 ${W} 900`} preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-70 lg:opacity-100">
        <motion.g style={{ originY: `${MID}px` }} animate={reduce ? undefined : { scaleY: [1, 0.82, 1.08, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2.6 }}>
          {waves.map((wv, i) => (
            <motion.path key={i} d={wv.d} fill="none" stroke={wv.c} strokeWidth={wv.w} strokeOpacity={wv.op} strokeLinecap="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.4, ease: EASE, delay: 0.3 + i * 0.15 }} />
          ))}
        </motion.g>
        <g opacity="0.35">
          {ticks.map((t, i) => (
            <motion.rect key={i} x={t.x} width="3" rx="1.5" fill="var(--color-signal)"
              initial={{ y: 860, height: 0 }} animate={{ y: 860 - t.h, height: t.h }}
              transition={{ duration: 0.9, ease: EASE, delay: 1 + i * 0.012 }} />
          ))}
        </g>
      </motion.svg>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
    </div>
  );
}

/* The live call card: an example call types itself out, line by line, then shows the result. */
function HeroCallCard() {
  const reduce = useReducedMotion();
  const lines = heroCall.lines;
  const [shown, setShown] = useState(0);
  const [typed, setTyped] = useState(Infinity);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduce) { setShown(lines.length); setTyped(Infinity); setDone(true); return; }
    let cancelled = false;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      await wait(1100);
      while (!cancelled) {
        setDone(false); setShown(0);
        await wait(500);
        for (let i = 0; i < lines.length; i++) {
          if (cancelled) return;
          setShown(i + 1);
          if (lines[i].who === "agent") {
            for (let c = 0; c <= lines[i].text.length; c += 2) { if (cancelled) return; setTyped(c); await wait(24); }
          }
          setTyped(Infinity);
          await wait(lines[i].who === "agent" ? 800 : 1000);
        }
        if (cancelled) return;
        setDone(true);
        await wait(5200);
      }
    })();
    return () => { cancelled = true; };
  }, [reduce, lines]);

  const speaking = !done && shown > 0 ? lines[shown - 1].who : null;

  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      {/* rotating dashed orbit behind the card */}
      <svg aria-hidden="true" viewBox="0 0 400 400" className="pointer-events-none absolute -inset-[14%] h-[128%] w-[128%] animate-spin-slow">
        <circle cx="200" cy="200" r="196" fill="none" stroke="var(--color-signal)" strokeOpacity="0.28" strokeDasharray="3 9" />
        <circle cx="200" cy="4" r="4" fill="var(--color-flare)" />
      </svg>

      <motion.div initial={{ opacity: 0, y: 40, rotateX: 8 }} animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 1, ease: EASE, delay: 0.35 }}>
        <SpotlightCard className="rounded-[2rem] bg-ink-2/80 p-5 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/10 backdrop-blur-xl sm:p-6">
          <div className="flex items-center gap-2.5 text-sm text-mist">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full rounded-full bg-flare animate-ping-soft" />
              <span className="relative inline-flex size-2.5 rounded-full bg-flare" />
            </span>
            Incoming call · AI agent
            <span className="ml-auto tabular-nums">{heroCall.time}</span>
          </div>

          <div className="mt-5 flex items-center gap-3.5">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-signal to-flare font-display font-bold text-ink">
              {heroCall.initials}
            </span>
            <div className="min-w-0">
              <p className="truncate font-semibold text-white">{heroCall.caller}</p>
              <p className="truncate text-sm text-mist">Calling {heroCall.clinic}</p>
            </div>
            <div aria-hidden="true" className="ml-auto flex h-9 items-center gap-[3px]">
              {Array.from({ length: 11 }, (_, i) => (
                <span key={i} className={`block h-9 w-[3px] origin-center rounded-full ${speaking === "caller" ? "bg-white/70" : "bg-signal"} ${speaking ? "animate-eq" : ""}`}
                  style={{ transform: speaking ? undefined : "scaleY(0.2)", animationDelay: `${(i * 0.09) % 0.6}s`, animationDuration: `${0.8 + (i % 4) * 0.15}s` }} />
              ))}
            </div>
          </div>

          <ol aria-label="Example call transcript" className="mt-5 flex h-[236px] flex-col justify-end gap-2.5 overflow-hidden">
            <AnimatePresence initial={false}>
              {lines.slice(0, shown).map((l, i) => {
                const last = i === shown - 1;
                const text = last && l.who === "agent" && typed !== Infinity ? l.text.slice(0, typed) : l.text;
                return (
                  <motion.li key={`${i}-${l.text}`} layout initial={{ opacity: 0, y: 14, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}
                    className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[0.92rem] leading-snug ${l.who === "agent"
                      ? "self-start rounded-bl-md bg-signal/15 text-white ring-1 ring-inset ring-signal/25"
                      : "self-end rounded-br-md bg-white/10 text-white/90"}`}>
                    <span className="mb-0.5 block text-[0.7rem] font-semibold uppercase tracking-wider text-signal-2/80">
                      {l.who === "agent" ? "Sara" : "Caller"}
                    </span>
                    {text}
                    {last && l.who === "agent" && typed !== Infinity && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-signal-2" />}
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ol>

          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
            <div className="rounded-2xl bg-white/5 p-3.5">
              <p className="flex items-center gap-1.5 text-xs text-mist"><Clock className="size-3.5" aria-hidden="true" />Call handled in</p>
              <p className="mt-1 font-display text-2xl font-bold tabular-nums text-white">
                {done ? <Counter value={heroCall.seconds} prefix="0:" duration={1.2} /> : "–"}
              </p>
            </div>
            <div className="rounded-2xl bg-white/5 p-3.5">
              <p className="flex items-center gap-1.5 text-xs text-mist"><CalendarCheck className="size-3.5" aria-hidden="true" />Outcome</p>
              <AnimatePresence mode="wait">
                {done ? (
                  <motion.p key="done" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                    className="mt-1 flex items-center gap-1.5 font-display text-2xl font-bold text-flare">
                    Booked <Check className="size-5" aria-hidden="true" />
                  </motion.p>
                ) : (
                  <motion.p key="wait" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="mt-1.5 text-lg font-medium text-mist">Listening…</motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>

      <div aria-hidden="true" className="absolute -left-6 -top-5 hidden animate-bob lg:-left-12 lg:-top-5 items-center gap-2 rounded-full bg-ink-3/90 px-4 py-2.5 text-sm font-semibold text-white shadow-xl ring-1 ring-white/10 backdrop-blur sm:flex">
        <span className="size-2 rounded-full bg-flare" />24/7 answering
      </div>
      <div aria-hidden="true" style={{ animationDelay: "-2.5s" }}
        className="absolute -bottom-6 right-6 hidden animate-bob lg:-right-10 items-center gap-2 rounded-full bg-ink-3/90 px-4 py-2.5 text-sm font-semibold text-white shadow-xl ring-1 ring-white/10 backdrop-blur sm:flex">
        <CalendarCheck className="size-4 text-signal" />Books appointments
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-blueprint pb-20 pt-32 sm:pt-40 lg:min-h-[100svh] lg:pb-28">
      <HeroWaves />
      <div className="container-x relative grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <Reveal y={12}><Eyebrow tone="dark">{hero.eyebrow}</Eyebrow></Reveal>
          <SplitText as="h1" text={hero.title} highlight={hero.highlight} delay={0.15}
            className="mt-6 font-display text-[2.6rem] font-bold text-white sm:text-6xl lg:text-7xl" />
          <Reveal delay={0.45}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">{hero.intro}</p>
          </Reveal>
          <Reveal delay={0.6}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <TalkButton label="Talk to Larkspur now" size="lg" />
              <Magnetic variant="flare" size="lg" href="/demo">Book a demo</Magnetic>
            </div>
            <p className="mt-7 flex items-center gap-2.5 text-sm text-mist">
              <span className="size-1.5 rounded-full bg-flare" />{hero.note}
              <Link href="/pricing" className="ml-1 font-medium text-signal-2 underline-offset-4 hover:underline">See pricing</Link>
            </p>
          </Reveal>
        </div>
        <HeroCallCard />
      </div>
    </section>
  );
}
