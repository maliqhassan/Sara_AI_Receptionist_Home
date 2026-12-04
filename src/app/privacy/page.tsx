import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

// DRAFT: have this checked before launch. Covers the website and the enquiry form only.
// The privacy information for patients whose calls Iris answers belongs in each clinic's own notice
// and in the data processing agreement - not here.
const company = site.legalName;
const updated = "4 December 2026";

export const metadata: Metadata = { title: "Privacy notice", description: `How ${company} uses the details you send through this website.` };

export default function Privacy() {
  return (
    <>
      <PageHero crumb="Privacy notice" eyebrow="Privacy" title="Privacy notice." intro="How we use the details you send through this website." />
      <section className="bg-white py-16 sm:py-20">
        <div className="container-x max-w-3xl text-lg leading-relaxed text-muted [&_a]:font-medium [&_a]:text-signal-deep [&_a]:underline [&_h2]:mb-3 [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_p]:mt-4">

      
      <p>This notice explains how {company} uses the personal details you give us through this website, mainly
        through the demo request form. Last updated {updated}.</p>

      <h2>Who we are</h2>
      <p>{company}{site.companyNumber ? `, a company registered in England and Wales (number ${site.companyNumber})` : ""}{site.address ? `, ${site.address}` : ""},
        is the controller of the details you send us. Questions about this notice or your details:
        <a href={`mailto:${site.email}`}>{site.email}</a>.{site.icoNumber && ` We're registered with the Information Commissioner's Office, number ${site.icoNumber}.`}</p>

      <h2>What we collect</h2>
      <p>When you request a demo: your name, your role, your clinic's name and type, how many sites it has,
        your work email, your phone number if you give it, the booking system you use if you tell us, and anything
        you write in the message box. We also note which page you sent the form from and when.</p>
      <p>We don't use advertising or tracking cookies, and the website doesn't load fonts or scripts from other
        companies.</p>

      <h2>Why we use it, and our lawful basis</h2>
      <p>We use your details to reply to your enquiry, arrange and run a demo, and, if your clinic decides to
        go ahead, to prepare an agreement. Our lawful basis is our legitimate interest in responding to people who
        ask about our service, and, where you're asking us to prepare a contract, taking steps at your request
        before entering into one.</p>
      <p>We won't add you to a mailing list or send you marketing unless you ask us to.</p>

      <h2>Who we share it with</h2>
      <p>Your details are kept in our own systems. We don't sell them or share them with anyone for their own
        purposes. Suppliers who host our systems or our email process them only on our instructions.</p>

      <h2>How long we keep it</h2>
      <p>If your clinic doesn't become a customer, we delete your enquiry <span className="rounded bg-yellow-100 px-1">24 months</span> after
        our last contact with you. If it does, your details become part of our customer records and are kept for
        as long as the contract lasts and for as long afterwards as the law requires.</p>

      <h2>Your rights</h2>
      <p>You can ask for a copy of the details we hold about you, ask us to correct or delete them, or object to
        how we use them. Email <a href={`mailto:${site.email}`}>{site.email}</a> and we'll reply within one month.</p>
      <p>If you're unhappy with how we've handled your details, you can complain to the Information Commissioner's
        Office at <a href="https://ico.org.uk/make-a-complaint/">ico.org.uk/make-a-complaint</a>.</p>

      <h2>Patients who call a clinic</h2>
      <p>When Iris answers a clinic's phone, the clinic is the controller of the call and we process it on the
        clinic's behalf, under a data processing agreement. The clinic's own privacy notice explains how it uses
        your details.</p>
            </div>
      </section>
    </>
  );
}
