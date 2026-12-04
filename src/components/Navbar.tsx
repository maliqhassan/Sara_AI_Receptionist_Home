"use client";

// Floating pill navigation: clear at the top, frosted once you scroll, hides while scrolling down and comes
// back when you scroll up. The active link sits on a pill that slides between links.
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { Magnetic, EASE } from "./motion";
import { nav } from "@/lib/site";
import { openCall } from "@/lib/call";

export default function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 240 && y > prev + 2 && !open);
    if (y < prev - 2) setHidden(false);
  });

  // On the home page, light up the link for the section in view.
  useEffect(() => {
    if (pathname !== "/") { setSection(null); return; }
    const els = nav.map((n) => document.getElementById(n.section)).filter(Boolean) as HTMLElement[];
    const visible = new Set<string>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
      setSection(nav.find((n) => visible.has(n.section))?.section ?? null);
    }, { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", key);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", key); menuBtn.current?.focus(); };
  }, [open]);

  const isActive = (n: (typeof nav)[number]) => (n.href.startsWith("/#") ? pathname === "/" && section === n.section : pathname === n.href);

  return (
    <>
      <motion.header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5"
        animate={{ y: hidden ? "-130%" : "0%" }} transition={{ duration: 0.4, ease: EASE }}>
        <div className={`mx-auto flex h-16 max-w-7xl items-center gap-4 rounded-2xl pl-4 pr-2.5 transition-[background-color,box-shadow,border-color] duration-300 sm:pl-5
          ${scrolled || open ? "border border-white/10 bg-ink/80 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)] backdrop-blur-xl" : "border border-transparent"}`}>
          <Link href="/" aria-label="Larkspur, home" className="relative z-[60] shrink-0 rounded-lg"><Logo size={30} /></Link>
          <nav aria-label="Main" className="ml-auto hidden items-center lg:flex">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={isActive(n) ? (n.href.startsWith("/#") ? "location" : "page") : undefined}
                className={`relative rounded-full px-4 py-2 text-[0.92rem] font-medium transition-colors ${isActive(n) ? "text-ink" : "text-white/80 hover:text-white"}`}>
                {isActive(n) && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-signal" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative">{n.label}</span>
              </Link>
            ))}
          </nav>
          <div className="ml-auto hidden items-center gap-2 sm:flex lg:ml-3">
            <Magnetic variant="ghost" onClick={openCall}>Talk to us</Magnetic>
            <Magnetic variant="flare" href="/demo">Book a demo</Magnetic>
          </div>
          <button ref={menuBtn} type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative z-[60] ml-auto grid size-11 place-items-center rounded-xl text-white ring-1 ring-inset ring-white/15 sm:ml-0 lg:hidden">
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" className="fixed inset-0 z-[45] flex flex-col bg-blueprint px-6 pb-10 pt-28 lg:hidden"
            initial={{ clipPath: "circle(0px at calc(100% - 44px) 48px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 48px)" }}
            exit={{ clipPath: "circle(0px at calc(100% - 44px) 48px)" }}
            transition={{ duration: 0.6, ease: EASE }}>
            <nav aria-label="Menu" className="flex flex-col">
              {[{ href: "/", label: "Home", section: "" }, ...nav].map((n, i) => (
                <motion.div key={n.href} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.15 + i * 0.06 }}>
                  <Link href={n.href} onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b border-white/10 py-4 font-display text-3xl font-bold text-white">
                    <span className="text-sm font-medium text-signal tabular-nums">{String(i + 1).padStart(2, "0")}</span>{n.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div className="mt-auto flex flex-col gap-3 pt-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.55 }}>
              <Magnetic variant="primary" size="lg" onClick={() => { setOpen(false); openCall(); }}>Talk to Larkspur now</Magnetic>
              <Magnetic variant="flare" size="lg" href="/demo">Book a demo</Magnetic>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
