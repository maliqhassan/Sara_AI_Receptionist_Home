"use client";

// Site-wide pieces around every page: reduced-motion support, the scroll progress bar,
// the phone action bar, and the pop-up with the live call.
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from "motion/react";
import { AudioLines, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import LiveCall from "./LiveCall";
import { OPEN_CALL, openCall } from "@/lib/call";
import { EASE } from "./motion";

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });
  return (
    <motion.div aria-hidden="true" style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-gradient-to-r from-signal via-signal-2 to-flare" />
  );
}

/* Sticky bar on phones: talk to our agent, or book a demo. */
export function MobileBar() {
  return (
    <nav aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 flex gap-2.5 border-t border-white/10 bg-ink/90 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl sm:hidden">
      <button type="button" onClick={openCall}
        className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-white/10 font-semibold text-white ring-1 ring-inset ring-white/15">
        <AudioLines className="size-5 text-signal" aria-hidden="true" /> Talk to us
      </button>
      <Link href="/demo" className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-flare font-semibold text-ink">
        Book a demo
      </Link>
    </nav>
  );
}

/* The live call pop-up, plus the floating "Talk to Larkspur" button on larger screens. */
export function CallDialog() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    const show = () => { opener.current = document.activeElement; setOpen(true); };
    window.addEventListener(OPEN_CALL, show);
    return () => window.removeEventListener(OPEN_CALL, show);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = "";
      (opener.current as HTMLElement | null)?.focus?.();
    };
  }, [open]);

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button type="button" onClick={openCall} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }} transition={{ duration: 0.5, ease: EASE, delay: 0.8 }}
            className="fixed bottom-6 right-6 z-40 hidden h-12 items-center gap-2.5 rounded-full bg-ink px-5 font-semibold text-white shadow-[0_18px_50px_-12px_rgba(28,28,34,0.6)] ring-1 ring-white/10 hover:bg-ink-3 sm:inline-flex">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full rounded-full bg-flare animate-ping-soft" />
              <span className="relative inline-flex size-2.5 rounded-full bg-flare" />
            </span>
            Talk to Larkspur
          </motion.button>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[70] flex items-end justify-center p-3 sm:items-center sm:p-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-ink/70 backdrop-blur-sm" onClick={() => setOpen(false)} aria-hidden="true" />
            <motion.div role="dialog" aria-modal="true" aria-labelledby="call-dialog-title"
              className="relative w-full max-w-md rounded-[2rem] bg-ink p-3 ring-1 ring-white/10"
              initial={{ y: 40, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 30, scale: 0.97 }} transition={{ duration: 0.45, ease: EASE }}>
              <div className="flex items-center justify-between px-3 pb-3 pt-1">
                <h2 id="call-dialog-title" className="font-display text-lg font-semibold text-white">Talk to Larkspur</h2>
                <button ref={closeRef} type="button" onClick={() => setOpen(false)} aria-label="Close and end the call"
                  className="grid size-9 place-items-center rounded-full text-mist hover:bg-white/10 hover:text-white">
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>
              <LiveCall compact />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
