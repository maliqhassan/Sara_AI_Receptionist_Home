import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { ContactCards, ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/motion";
import { contact } from "@/lib/content";

export const metadata: Metadata = {
  title: "Book a demo",
  description: "Tell us about your clinic and we'll set up a demo of Iris answering as your clinic, with your treatments and opening hours.",
};

export default function Demo() {
  return (
    <>
      <PageHero crumb="Book a demo" eyebrow={contact.eyebrow} title={contact.title} highlight={contact.highlight} intro={contact.intro} />
      <section aria-label="Demo request" className="bg-paper py-16 sm:py-24">
        <div className="container-x grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal><ContactForm /></Reveal>
          <Reveal delay={0.1}><ContactCards /></Reveal>
        </div>
      </section>
    </>
  );
}
