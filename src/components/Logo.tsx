// The Larkspur logo: the voice mark (three bars, like a voice on the line) and the name.
// The mark is exactly /favicon.svg, everywhere, in the site's colours: a graphite tile, a white centre bar and
// tangerine side bars. On dark backgrounds a faint outline keeps the graphite tile visible.
import { site } from "@/lib/site";

export default function Logo({ size = 30, tone = "dark" }: { size?: number; tone?: "dark" | "light" }) {
  const onDark = tone === "dark";
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#1c1c22" />
        {onDark && <rect x="0.5" y="0.5" width="31" height="31" rx="7.5" fill="none" stroke="#ffffff" strokeOpacity="0.2" />}
        <rect x="7" y="10" width="3.2" height="12" rx="1.6" fill="#ff6a1a" />
        <rect x="14.4" y="6" width="3.2" height="20" rx="1.6" fill="#ffffff" />
        <rect x="21.8" y="11.5" width="3.2" height="9" rx="1.6" fill="#ff6a1a" />
      </svg>
      <span className={`font-display text-xl font-bold tracking-tight ${onDark ? "text-white" : "text-ink"}`}>{site.company}</span>
    </span>
  );
}
