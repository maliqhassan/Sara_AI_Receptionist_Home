"use client";

// Reusable animation pieces. Every section uses these rather than inventing its own motion.
// All of them respect the visitor's "reduce motion" setting (see MotionProvider in Chrome.tsx).
import Link from "next/link";
import {
  animate, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform, type Variants,
} from "motion/react";
import { Fragment, useEffect, useRef, type ComponentProps, type ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/* Reveal: fades and rises 28px into place the first time it scrolls into view. */
export function Reveal({ children, delay = 0, className, y = 28 }:
  { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, ease: EASE, delay }}>
      {children}
    </motion.div>
  );
}

/* Stagger: children (StaggerItem) rise and scale in one after another. */
const staggerParent: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const staggerChild: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: EASE } },
};
export function Stagger({ children, className, as = "div" }:
  { children: ReactNode; className?: string; as?: "div" | "ul" | "ol" | "dl" }) {
  const C = motion[as];
  return (
    <C className={className} variants={staggerParent} initial="hidden" whileInView="show"
      viewport={{ once: true, margin: "-60px" }}>
      {children}
    </C>
  );
}
export function StaggerItem({ children, className, as = "div" }:
  { children: ReactNode; className?: string; as?: "div" | "li" }) {
  const C = motion[as];
  return <C className={className} variants={staggerChild}>{children}</C>;
}

/* SplitText: a headline that reveals word by word, each word sliding up out of a mask.
   Words listed in `highlight` get the gradient. */
export function SplitText({ text, highlight = [], as = "h2", className, delay = 0, tone = "dark", id }: {
  text: string; highlight?: string[]; as?: "h1" | "h2" | "h3"; className?: string; delay?: number;
  tone?: "dark" | "light"; id?: string;
}) {
  const Tag = as;
  const words = text.split(" ");
  const hl = new Set(highlight);
  return (
    <Tag id={id} className={className} aria-label={text}>
      <motion.span aria-hidden="true" initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }}
        transition={{ staggerChildren: 0.06, delayChildren: delay }} className="block">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
              <motion.span className={`inline-block will-change-transform ${hl.has(w) ? (tone === "dark" ? "text-gradient" : "text-gradient-deep") : ""}`}
                variants={{ hidden: { y: "110%", rotate: 4 }, show: { y: "0%", rotate: 0, transition: { duration: 0.8, ease: EASE } } }}>
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 && " "}
          </Fragment>
        ))}
      </motion.span>
    </Tag>
  );
}

/* Counter: counts up to `value` when it comes into view. Shows the final number straight away
   without JavaScript or with reduced motion. */
export function Counter({ value, prefix = "", suffix = "", duration = 1.6, className }:
  { value: number; prefix?: string; suffix?: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduce) return;
    const controls = animate(0, value, {
      duration, ease: EASE, onUpdate: (v) => { el.textContent = `${prefix}${Math.round(v)}${suffix}`; },
    });
    return () => controls.stop();
  }, [inView, reduce, value, prefix, suffix, duration]);
  return <span ref={ref} className={className}>{`${prefix}${value}${suffix}`}</span>;
}

/* Magnetic: a button or link that leans toward the cursor, with a shimmer and a glow on hover. */
const variants = {
  primary: "bg-flare text-ink hover:shadow-[0_10px_40px_-8px_rgba(62,213,152,0.7)]",
  flare: "bg-white text-ink hover:bg-flare-2 hover:shadow-[0_10px_40px_-8px_rgba(168,240,207,0.55)]",
  dark: "bg-ink text-white hover:shadow-[0_10px_40px_-10px_rgba(15,14,41,0.6)]",
  ghost: "bg-white/5 text-white ring-1 ring-inset ring-white/20 hover:bg-white/10",
  "ghost-light": "bg-white text-ink ring-1 ring-inset ring-line hover:ring-signal-deep/40",
};
type MagneticProps = {
  children: ReactNode; variant?: keyof typeof variants; className?: string; size?: "md" | "lg";
  href?: string; onClick?: () => void; type?: "button" | "submit"; disabled?: boolean;
} & Omit<ComponentProps<"button">, "children" | "onClick" | "type" | "ref">;
const MotionLink = motion.create(Link);
export function Magnetic({ children, variant = "primary", className = "", size = "md", href, onClick, type = "button", ...rest }: MagneticProps) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18 }), sy = useSpring(y, { stiffness: 260, damping: 18 });
  const reduce = useReducedMotion();
  const move = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX - r.left) / r.width - 0.5) * 14);
    y.set(((e.clientY - r.top) / r.height - 0.5) * 10);
  };
  const leave = () => { x.set(0); y.set(0); };
  const cls = `shimmer relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold
    transition-[box-shadow,background-color] duration-300 ${size === "lg" ? "h-14 px-7 text-base" : "h-11 px-5 text-[0.95rem]"}
    ${variants[variant]} ${className}`;
  const common = { className: cls, style: { x: sx, y: sy }, onPointerMove: move, onPointerLeave: leave, whileTap: { scale: 0.97 } };
  if (href) {
    const external = href.startsWith("mailto:") || href.startsWith("http");
    return external
      ? <motion.a href={href} {...common}>{children}</motion.a>
      : <MotionLink href={href} {...common}>{children}</MotionLink>;
  }
  return <motion.button type={type} onClick={onClick} {...common} {...(rest as object)}>{children}</motion.button>;
}

/* SpotlightCard: a soft glow follows the cursor, and the card tilts slightly toward it. */
export function SpotlightCard({ children, className = "", tone = "dark", tilt = true }:
  { children: ReactNode; className?: string; tone?: "dark" | "light"; tilt?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5), py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(px, [0, 1], [-8, 8]), { stiffness: 200, damping: 20 });
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
    e.currentTarget.style.setProperty("--mx", `${fx * 100}%`);
    e.currentTarget.style.setProperty("--my", `${fy * 100}%`);
    px.set(fx); py.set(fy);
  };
  const leave = () => { px.set(0.5); py.set(0.5); };
  const glow = tone === "dark" ? "rgba(142,162,255,0.22)" : "rgba(59,79,199,0.10)";
  return (
    <motion.div ref={ref} onPointerMove={move} onPointerLeave={leave}
      style={tilt && !reduce ? { rotateX: rx, rotateY: ry, transformPerspective: 900 } : undefined}
      className={`group relative overflow-hidden ${className}`}>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), ${glow}, transparent 60%)` }} />
      <div className="relative">{children}</div>
    </motion.div>
  );
}

/* Marquee: an endless strip. Pauses on hover; stands still for reduced motion. */
export function Marquee({ items, reverse = false, outlined = false, speed = 40, className = "", itemClassName = "" }: {
  items: string[]; reverse?: boolean; outlined?: boolean; speed?: number; className?: string; itemClassName?: string;
}) {
  const list = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className={`flex items-center whitespace-nowrap ${outlined ? "text-outline" : ""} ${itemClassName}`}>{t}</li>
      ))}
    </ul>
  );
  return (
    <div className={`marquee mask-fade-x overflow-hidden ${className}`}>
      <div className={`marquee-track ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}
        style={{ ["--marquee-speed" as string]: `${speed}s` }}>
        {list(false)}{list(true)}
      </div>
    </div>
  );
}

/* Eyebrow: the small pill above each section heading, with a pulsing dot. */
export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <span className={`inline-flex max-w-full items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em]
      ${tone === "dark" ? "bg-signal/10 text-signal-2 ring-1 ring-inset ring-signal/25" : "bg-signal-deep/[0.07] text-signal-deep ring-1 ring-inset ring-signal-deep/15"}`}>
      <span className="relative flex size-1.5">
        <span className={`absolute inline-flex size-full rounded-full animate-ping-soft ${tone === "dark" ? "bg-signal" : "bg-signal-deep"}`} />
        <span className={`relative inline-flex size-1.5 rounded-full ${tone === "dark" ? "bg-signal" : "bg-signal-deep"}`} />
      </span>
      {children}
    </span>
  );
}

/* SectionHeading: eyebrow + split-text title + intro, used at the top of every section. */
export function SectionHeading({ eyebrow, title, highlight, intro, tone = "light", align = "left", id, className = "" }: {
  eyebrow: string; title: string; highlight?: string[]; intro?: string; tone?: "light" | "dark";
  align?: "left" | "center"; id?: string; className?: string;
}) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <Reveal y={12}><Eyebrow tone={tone}>{eyebrow}</Eyebrow></Reveal>
      <SplitText id={id} text={title} highlight={highlight} tone={tone === "dark" ? "dark" : "light"}
        className={`mt-5 font-display text-3xl font-bold sm:text-4xl lg:text-5xl ${tone === "dark" ? "text-white" : "text-ink"}`} />
      {intro && (
        <Reveal delay={0.15}>
          <p className={`mt-5 text-lg leading-relaxed ${tone === "dark" ? "text-mist" : "text-muted"}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
