"use client";

// A looping example call: the transcript plays out while the steps on the right light up in turn.
// Play/pause and a scrubber with one segment per step, so visitors can stop and read.
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Check, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Counter, EASE, Reveal, SectionHeading } from "../motion";
import { TalkButton } from "../TalkButton";
import { demo } from "@/lib/content";

const SEGMENT_MS = 3600;

export default function CallDemo() {
  const reduce = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const inView = useInView(root, { margin: "-20% 0px" });
  const [seg, setSeg] = useState(0);
  const [progress, setProgress] = useState(0);        // 0..1 within the current segment
  const progressRef = useRef(0);
  const [playing, setPlaying] = useState(true);
  const n = demo.segments.length;

  // Reduced motion: start paused on the last step, so everything is visible at once.
  useEffect(() => { if (reduce) { setPlaying(false); setSeg(n - 1); progressRef.current = 1; setProgress(1); } }, [reduce, n]);

  useEffect(() => {
    if (!playing || !inView) return;
    let raf = 0, last = performance.now();
    const tick = (now: number) => {
      progressRef.current += (now - last) / SEGMENT_MS; last = now;
      if (progressRef.current >= 1) { progressRef.current = 0; setSeg((s) => (s + 1) % n); }
      setProgress(progressRef.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, inView, n]);

  const visibleLines = demo.segments.slice(0, seg + 1).flatMap((s) => s.lines);
  const lastLine = demo.lines[visibleLines[visibleLines.length - 1]];
  const finished = seg === n - 1;

  return (
    <section ref={root} id="demo-call" aria-labelledby="demo-h" className="relative overflow-hidden bg-blueprint py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/3 size-[520px] rounded-full bg-signal/15 blur-[120px] animate-drift" />
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading id="demo-h" tone="dark" eyebrow={demo.eyebrow} title={demo.title} highlight={demo.highlight} intro={demo.intro} />
          <Reveal delay={0.2}><TalkButton label="Try it yourself" size="lg" /></Reveal>
        </div>

        <Reveal delay={0.1} className="mt-14">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.35fr_1fr]">
            {/* the call window */}
            <div className="overflow-hidden rounded-[2rem] bg-ink-2/80 ring-1 ring-white/10 backdrop-blur">
              <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
                <span aria-hidden="true" className="flex gap-1.5"><i className="size-3 rounded-full bg-white/15" /><i className="size-3 rounded-full bg-white/15" /><i className="size-3 rounded-full bg-white/15" /></span>
                <span className="truncate text-sm text-mist">Willow Lane Clinic · 21:12 · clinic closed</span>
                <span className="ml-auto flex items-center gap-2 text-sm font-medium text-flare">
                  <span className="relative flex size-2"><span className="absolute inline-flex size-full rounded-full bg-flare animate-ping-soft" /><span className="relative size-2 rounded-full bg-flare" /></span>
                  <span className="hidden sm:inline">Iris on the line</span>
                </span>
              </div>
              <div aria-hidden="true" className="flex h-20 items-center justify-center gap-[3px] border-b border-white/5 bg-ink/40 px-5">
                {Array.from({ length: 48 }, (_, i) => (
                  <span key={i} className={`block h-14 w-[3px] origin-center rounded-full ${lastLine?.who === "caller" ? "bg-white/50" : "bg-signal"} ${playing ? "animate-eq" : ""}`}
                    style={{ transform: playing ? undefined : `scaleY(${0.15 + 0.5 * Math.abs(Math.sin(i * 0.7))})`,
                      animationDelay: `${(i * 0.07) % 0.9}s`, animationDuration: `${0.7 + (i % 5) * 0.12}s` }} />
                ))}
              </div>
              <ol aria-label="Example call transcript" className="flex h-[340px] flex-col justify-end gap-3 overflow-hidden p-5 sm:h-[360px] sm:p-6">
                <AnimatePresence initial={false}>
                  {visibleLines.map((li) => {
                    const l = demo.lines[li];
                    return (
                      <motion.li key={li} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className={`max-w-[85%] rounded-2xl px-4 py-3 leading-snug ${l.who === "agent"
                          ? "self-start rounded-bl-md bg-signal/15 text-white ring-1 ring-inset ring-signal/25"
                          : "self-end rounded-br-md bg-white/10 text-white/90"}`}>
                        <span className="mb-0.5 block text-xs font-semibold text-signal-2/80">{l.who === "agent" ? "Iris" : "Caller"}</span>
                        {l.text}
                      </motion.li>
                    );
                  })}
                </AnimatePresence>
              </ol>
              {/* controls: play/pause + one scrubber segment per step */}
              <div className="flex items-center gap-4 border-t border-white/10 px-5 py-4">
                <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause the example call" : "Play the example call"}
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-signal text-ink hover:bg-signal-2">
                  {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4 translate-x-px" aria-hidden="true" />}
                </button>
                <div className="flex flex-1 gap-1.5" role="group" aria-label="Jump to a step">
                  {demo.segments.map((s, i) => (
                    <button key={s.step} type="button" onClick={() => { setSeg(i); progressRef.current = 0; setProgress(0); }}
                      aria-label={`Step ${i + 1}: ${s.step}`} aria-current={i === seg ? "step" : undefined}
                      className="group relative h-8 flex-1">
                      <span className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 overflow-hidden rounded-full bg-white/10 group-hover:bg-white/20">
                        <span className="block h-full rounded-full bg-gradient-to-r from-signal to-flare"
                          style={{ width: i < seg ? "100%" : i === seg ? `${progress * 100}%` : "0%" }} />
                      </span>
                    </button>
                  ))}
                </div>
                <span className="hidden text-sm tabular-nums text-mist sm:inline">{seg + 1}/{n}</span>
              </div>
            </div>

            {/* the steps, lighting up in turn */}
            <div className="rounded-[2rem] bg-ink-2/60 p-5 ring-1 ring-white/10 sm:p-6">
              <p className="text-sm text-mist">What Iris is doing</p>
              <ol className="mt-4 space-y-2.5">
                {demo.segments.map((s, i) => {
                  const state = i < seg ? "done" : i === seg ? "now" : "next";
                  return (
                    <li key={s.step} className={`flex items-center gap-4 rounded-2xl p-3.5 transition-colors duration-500
                      ${state === "now" ? "bg-signal/15 ring-1 ring-inset ring-signal/40" : state === "done" ? "bg-white/[0.04]" : "opacity-45"}`}>
                      <span className={`grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors
                        ${state === "done" ? "bg-flare text-ink" : state === "now" ? "bg-signal text-ink" : "bg-white/10 text-mist"}`}>
                        {state === "done" ? <Check className="size-4" aria-hidden="true" /> : i + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="font-semibold text-white">{s.step}</p>
                        <p className="text-sm text-mist">
                          {state === "next" ? "…" : s.text ?? (state === "now"
                            ? <Counter key={`${seg}-${i}`} value={s.value!} prefix={s.prefix} suffix={s.suffix} duration={1} />
                            : `${s.prefix}${s.value}${s.suffix}`)}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
              <AnimatePresence>
                {finished && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {demo.results.map((r) => (
                      <div key={r.title} className="rounded-2xl bg-flare/10 p-3.5 ring-1 ring-inset ring-flare/30">
                        <p className="text-sm font-semibold text-flare">{r.title}</p>
                        <p className="mt-0.5 text-sm text-white/80">{r.text}</p>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
              <p className="mt-5 text-xs text-mist/80">{demo.note}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
