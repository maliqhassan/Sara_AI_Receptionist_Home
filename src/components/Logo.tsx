// The Larkspur logo: the voice mark (three bars, like a voice on the line) and the name. Same mark as /favicon.svg.
import { site } from "@/lib/site";

export default function Logo({ size = 30, tone = "dark" }: { size?: number; tone?: "dark" | "light" }) {
  const onDark = tone === "dark";
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill={onDark ? "#ffffff" : "#17163a"} />
        <rect x="7" y="10" width="3.2" height="12" rx="1.6" fill="#3ed598" />
        <rect x="14.4" y="6" width="3.2" height="20" rx="1.6" fill={onDark ? "#17163a" : "#ffffff"} />
        <rect x="21.8" y="11.5" width="3.2" height="9" rx="1.6" fill="#3ed598" />
      </svg>
      <span className={`font-display text-xl font-bold tracking-tight ${onDark ? "text-white" : "text-ink"}`}>{site.company}</span>
    </span>
  );
}
