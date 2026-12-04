import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Eyebrow, Reveal, SplitText } from "./motion";

// The dark header at the top of every inner page: breadcrumb, eyebrow, split-text title.
export default function PageHero({ crumb, eyebrow, title, highlight, intro }:
  { crumb: string; eyebrow: string; title: string; highlight?: string[]; intro?: string }) {
  return (
    <section className="relative overflow-hidden bg-blueprint pb-20 pt-36 sm:pb-24 sm:pt-44">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-24 size-[480px] rounded-full bg-signal/20 blur-[120px] animate-drift" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-1/4 size-[420px] rounded-full bg-flare/10 blur-[120px] animate-drift-2" />
      <div className="container-x relative">
        <Reveal y={10}>
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-sm text-mist">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="size-4" /></li>
              <li aria-current="page" className="text-white">{crumb}</li>
            </ol>
          </nav>
        </Reveal>
        <div className="mt-8"><Reveal y={10} delay={0.05}><Eyebrow tone="dark">{eyebrow}</Eyebrow></Reveal></div>
        <SplitText as="h1" text={title} highlight={highlight}
          className="mt-5 max-w-4xl font-display text-[2.6rem] font-bold text-white sm:text-6xl lg:text-7xl" />
        {intro && <Reveal delay={0.2}><p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">{intro}</p></Reveal>}
      </div>
    </section>
  );
}
