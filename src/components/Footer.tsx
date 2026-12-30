import Link from "next/link";
import { Mail } from "lucide-react";
import Logo from "./Logo";
import { site } from "@/lib/site";
import { TalkButton } from "./TalkButton";

const columns = [
  { title: "Product", links: [["How it works", "/#how"], ["What Iris does", "/#features"], ["Your portal", "/#portal"], ["Pricing", "/pricing"]] },
  { title: "Company", links: [["Book a demo", "/demo"], ["Patient data", "/#data"], ["Questions", "/#faq"], [site.email, `mailto:${site.email}`]] },
  { title: "Legal", links: [["Privacy notice", "/privacy"]] },
];

export default function Footer() {
  const year = 2026; // static export: set at build time, update yearly
  return (
    <footer className="relative overflow-hidden bg-blueprint text-mist">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 size-[520px] rounded-full bg-signal/10 blur-[120px]" />
      <div className="container-x relative grid grid-cols-1 gap-12 py-16 sm:py-20 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo size={32} />
          <p className="mt-5 leading-relaxed">
            Iris, the AI receptionist for UK private clinics. She answers when your team can&apos;t, books into your
            practice system and stores patient data in London.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <TalkButton />
            <a href={`mailto:${site.email}`} aria-label={`Email ${site.company}`}
              className="grid size-11 place-items-center rounded-full text-white ring-1 ring-inset ring-white/15 hover:bg-white/10">
              <Mail className="size-5" aria-hidden="true" />
            </a>
          </div>
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <h2 className="font-display text-sm font-semibold text-white">{c.title}</h2>
            <ul className="mt-4 space-y-3">
              {c.links.map(([label, href]) => (
                <li key={href}>
                  {href.startsWith("mailto:")
                    ? <a href={href} className="hover:text-white">{label}</a>
                    : <Link href={href} className="hover:text-white">{label}</Link>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container-x relative flex flex-col gap-2 border-t border-white/10 py-6 text-sm sm:flex-row sm:gap-6">
        <span>© {year} {site.legalName}{site.companyNumber && ` · Company number ${site.companyNumber}`}</span>
        <span>Hosted in London on Amazon Web Services.</span>
      </div>
    </footer>
  );
}
