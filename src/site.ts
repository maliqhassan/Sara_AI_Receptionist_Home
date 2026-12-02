// Everything about the business that appears on the website, in one place.
// TODO before launch: fill in the company details below (shown in the footer and the privacy notice).

export const site = {
  product: "Sara",
  tagline: "AI receptionist for UK clinics",
  company: "Sara AI Receptionist",                 // TODO: your registered company name
  companyNumber: "",                               // TODO: Companies House number, once registered
  address: "",                                     // TODO: registered office address
  email: "hello@example.com",                      // TODO: the address enquiries should go to
  icoNumber: "",                                   // TODO: ICO registration number (data protection fee)
  enquiryUrl: import.meta.env.PUBLIC_ENQUIRY_URL as string | undefined,
};

export const nav = [
  { href: "/#how", label: "How it works" },
  { href: "/#team", label: "Your team's view" },
  { href: "/#data", label: "Patient data" },
  { href: "/#faq", label: "Questions" },
];
