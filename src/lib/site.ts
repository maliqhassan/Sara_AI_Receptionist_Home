// Everything about the business that appears on the website, in one place.
// TODO before launch: fill in the company details below (shown in the footer and the privacy notice).
// The company name is also in the Iris platform: clinics/website_demo.py (COMPANY) - change both together.

export const site = {
  company: "Larkspur",                    // the company (logo, footer, page titles)
  product: "Iris",                        // the receptionist herself
  tagline: "AI receptionist for UK clinics",
  legalName: "Larkspur Ltd",              // TODO: your registered company name
  companyNumber: "",                      // TODO: Companies House number, once registered
  address: "",                            // TODO: registered office address
  email: "hello@larkspur.co.uk",          // TODO: the address enquiries should go to
  icoNumber: "",                          // TODO: ICO registration number (data protection fee)
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.larkspur.co.uk",
  // The back office's public enquiry address (the demo form posts here)
  enquiryUrl: process.env.NEXT_PUBLIC_ENQUIRY_URL || "",
  // The live call with Larkspur's AI agent (the Iris platform's web_demo.py), e.g. https://sara.larkspur.co.uk/api/demo-call
  demoCallUrl: process.env.NEXT_PUBLIC_DEMO_CALL_URL || "",
  logo: "/favicon.svg",
};

export const nav = [
  { href: "/#how", label: "How it works", section: "how" },
  { href: "/#portal", label: "Your portal", section: "portal" },
  { href: "/pricing", label: "Pricing", section: "pricing" },
  { href: "/#data", label: "Patient data", section: "data" },
  { href: "/#faq", label: "Questions", section: "faq" },
];
