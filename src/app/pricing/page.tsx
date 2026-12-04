import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { Accordion, CtaBanner, Plans } from "@/components/home/Sections2";
import { Reveal, SectionHeading, Stagger, StaggerItem } from "@/components/motion";
import { everyPlan, pricingFaqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple monthly plans for Larkspur's AI receptionist, Sara. Set-up done for you, no long contract.",
};

export default function Pricing() {
  return (
    <>
      <PageHero crumb="Pricing" eyebrow="Pricing" title="Simple plans, set up for you." highlight={["set", "up"]}
        intro="Every plan includes set-up by our team, a routing number for your calls and your clinic's own portal. Month to month, no long contract." />
      <section aria-label="Plans" className="bg-paper py-20 sm:py-24">
        <div className="container-x">
          <Plans full />
          <Reveal><p className="mt-8 text-muted">Prices exclude VAT. Not sure which fits? Press <b className="text-ink">Talk to Larkspur</b> and ask our AI agent, or book a demo and we&apos;ll recommend one.</p></Reveal>
        </div>
      </section>
      <section aria-labelledby="every-h" className="bg-white py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading id="every-h" eyebrow="Included" title="In every plan." highlight={["every"]} />
          <Stagger className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {everyPlan.map(([t, d]) => (
              <StaggerItem key={t} className="rounded-3xl border border-line bg-paper/60 p-6">
                <h3 className="text-lg font-semibold">{t}</h3><p className="mt-1.5 text-muted">{d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <section aria-labelledby="pfaq-h" className="bg-paper py-20 sm:py-24">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading id="pfaq-h" eyebrow="Questions" title="Pricing questions." highlight={["questions."]} />
          <Reveal><Accordion items={pricingFaqs} /></Reveal>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
