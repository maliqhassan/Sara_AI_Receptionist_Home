// Everything about the business that appears on the website, in one place.
// TODO before launch: fill in the company details below (shown in the footer and the privacy notice).
// The company name is also in the Sara platform: clinics/website_demo.py (COMPANY) - change both together.

export const site = {
  company: "Larkspur",                             // the company (logo, footer, page titles)
  product: "Sara",                                 // the receptionist herself
  tagline: "AI receptionist for UK clinics",
  legalName: "Larkspur Ltd",                       // TODO: your registered company name
  companyNumber: "",                               // TODO: Companies House number, once registered
  address: "",                                     // TODO: registered office address
  email: "hello@larkspur.co.uk",                   // TODO: the address enquiries should go to
  icoNumber: "",                                   // TODO: ICO registration number (data protection fee)
  enquiryUrl: import.meta.env.PUBLIC_ENQUIRY_URL as string | undefined,
  // The live demo call (the Sara platform's web_demo.py), e.g. https://sara.larkspur.co.uk/api/demo-call
  demoCallUrl: import.meta.env.PUBLIC_DEMO_CALL_URL as string | undefined,
};

export const nav = [
  { href: "/#how", label: "How it works" },
  { href: "/#portal", label: "Your portal" },
  { href: "/pricing", label: "Pricing" },
  { href: "/#data", label: "Patient data" },
  { href: "/#faq", label: "Questions" },
];
