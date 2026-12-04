// Larkspur's plans: the pricing page and the home page both read this.
// TODO before launch: these prices are PLACEHOLDERS. Set your real ones here AND in the Sara platform's
// clinics/website_demo.py ("pricing" topic), so the website and Larkspur's phone agent say the same thing.

export const plans = [
  {
    name: "Starter",
    for: "One clinic that misses calls at busy times and after hours.",
    price: "£199",
    per: "a month",
    calls: "Up to 300 calls a month",
    features: [
      "Sara answers on your own number, diverted to your routing number",
      "Questions answered in your clinic's words",
      "Messages for your team, read back to the caller",
      "Booking requests your team confirms in one click",
      "Your clinic's own portal",
    ],
    cta: "Book a demo",
  },
  {
    name: "Practice",
    for: "Clinics that want Sara booking straight into their diary.",
    price: "£349",
    per: "a month",
    calls: "Up to 800 calls a month",
    features: [
      "Everything in Starter",
      "Connected to your practice management system",
      "Books, moves and cancels appointments",
      "Puts callers through to your team in opening hours",
      "Email alerts and a monthly report",
    ],
    cta: "Book a demo",
    featured: true,
  },
  {
    name: "Group",
    for: "Several sites, or more than 800 calls a month.",
    price: "Let's talk",
    per: "",
    calls: "Calls to suit your sites",
    features: [
      "Everything in Practice",
      "A Sara for each site, each with its own portal",
      "One overview for the whole group",
      "A named contact on our team",
    ],
    cta: "Talk to us",
  },
];

export const everyPlan = [
  ["Set-up done for you", "We connect your system, load your answers and give you a routing number."],
  ["No long contract", "Month to month. Stop with a month's notice."],
  ["UK data, kept apart", "Patient data stays on our UK servers, separate for every clinic."],
  ["Two calls at once", "Sara can answer two callers at the same time for each clinic."],
  ["Clear about being AI", "Sara tells every caller she's a virtual assistant."],
  ["Improves with you", "The portal shows what patients asked that Sara couldn't answer yet."],
];
