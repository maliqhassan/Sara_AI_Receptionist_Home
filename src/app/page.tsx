import Hero from "@/components/home/Hero";
import { Features, Meet, Strips } from "@/components/home/Sections1";
import CallDemo from "@/components/home/CallDemo";
import { Cases, CtaBanner, Faq, HowItWorks, Portal, PricingTeaser, Why } from "@/components/home/Sections2";
import { Contact } from "@/components/ContactForm";

export default function Home() {
  return (
    <>
      <Hero />
      <Strips />
      <Meet />
      <Features />
      <CallDemo />
      <HowItWorks />
      <Portal />
      <Why />
      <Cases />
      <PricingTeaser />
      <Faq />
      <Contact />
      <CtaBanner />
    </>
  );
}
