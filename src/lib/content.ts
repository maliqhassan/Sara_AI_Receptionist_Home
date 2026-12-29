// All the words on the website. Change copy here, not in the components.
// Examples use a fictional clinic (Willow Lane) and fictional patients with Ofcom drama numbers (07700 900xxx).

export const hero = {
  eyebrow: "AI receptionist for UK private clinics",
  title: "Every call to your clinic, answered.",
  highlight: ["answered."],
  intro:
    "Larkspur gives your clinic Iris, an AI receptionist who books appointments into your practice system, answers patients' questions and takes messages, whenever your team can't pick up.",
  note: "Built for UK private clinics. Patient data is stored in London.",
};

// The hero's call card: a looping example call (fictional clinic and patient)
export const heroCall = {
  clinic: "Willow Lane Clinic",
  caller: "Hannah Lee",
  initials: "HL",
  time: "21:12",
  lines: [
    { who: "agent", text: "Willow Lane Clinic, this is Iris, the clinic's virtual assistant. How can I help?" },
    { who: "caller", text: "Could I book an acne consultation on Thursday?" },
    { who: "agent", text: "On Thursday I have 9 AM, 10 AM or 11:30. Which suits you?" },
    { who: "caller", text: "Ten, please." },
    { who: "agent", text: "Lovely, that's booked for Thursday at 10 AM, Hannah." },
  ] as { who: "agent" | "caller"; text: string }[],
  seconds: 47,
};

// Moving strips under the hero
export const askedAbout = [
  "New bookings", "Moving appointments", "Cancellations", "Prices", "Parking", "Opening hours",
  "Insurance", "Messages for the team", "Call backs", "Test results", "Directions", "Out-of-hours calls",
];
export const clinicTypes = [
  "Dermatology", "Aesthetics", "Physiotherapy", "Private GP", "Dental", "Cosmetic surgery",
  "Chiropractic", "Podiatry", "Fertility", "Hair loss", "Mental health", "Sports medicine",
];

// "Meet Iris" (about teaser)
export const meet = {
  eyebrow: "Meet Iris",
  title: "A receptionist who picks up every time.",
  highlight: ["every", "time."],
  intro:
    "Iris answers on your clinic's own number when your team is busy, at lunch or gone home. She talks like your front desk, checks every detail back with the caller, and puts everything in your portal.",
  cards: [
    { icon: "clock", title: "Day and night", text: "Answers out of hours, so the morning starts with bookings, not voicemails." },
    { icon: "calendar", title: "Into your diary", text: "Books straight into the practice system you already use." },
    { icon: "message", title: "Messages that make sense", text: "Name, number and reason, read back to the caller." },
    { icon: "shield", title: "Knows her limits", text: "No medical advice. Emergencies are told to call 999." },
  ],
  badge: { value: "0:47", label: "an example call, from hello to booked" },
};

// What Iris does (features grid)
export const features = {
  eyebrow: "What Iris does",
  title: "Everything your front desk does on the phone.",
  highlight: ["front", "desk"],
  intro: "The same jobs, done the same careful way: every name, number, date and time read back before anything is saved.",
  items: [
    { icon: "calendar", title: "Booking appointments", text: "Finds a free time in your diary and books it, after reading every detail back.",
      line: "On Thursday I have 9 AM, 10 AM or 11:30 free. What time works best?" },
    { icon: "repeat", title: "Moving and cancelling", text: "Finds the patient by phone number and date of birth, then changes the booking.",
      line: "I've found your appointment on Monday at 2 PM. Shall I move it to Wednesday?" },
    { icon: "help", title: "Answering questions", text: "Parking, prices, opening hours, insurance, in your clinic's own words.",
      line: "There's a pay-and-display car park on Mill Street, two minutes' walk away." },
    { icon: "message", title: "Taking messages", text: "Name, number and reason, checked with the caller and in your portal in seconds.",
      line: "So Tom, on 07700 900123, would like a call back about his results. Is that right?" },
    { icon: "phone", title: "Putting calls through", text: "Passes callers to your team during opening hours when they ask for a person.",
      line: "Of course. I'll put you through to the team now." },
    { icon: "moon", title: "Nights and weekends", text: "Answers when you're closed, and your team sees every call in the morning.",
      line: "The clinic's closed now, but I can book you in or take a message." },
  ],
};

// Live call demo (looping simulated call)
export const demo = {
  eyebrow: "See a call",
  title: "One call, start to finish.",
  highlight: ["start", "finish."],
  intro: "A patient rings at 9:12 at night. Watch what Iris does, then try her yourself.",
  segments: [
    { step: "Greets the caller", value: 1, prefix: "Answered on ring ", suffix: "", lines: [0] },
    { step: "Understands the request", text: "Acne consultation, Thursday", lines: [1] },
    { step: "Checks your diary", value: 3, prefix: "", suffix: " free times found", lines: [2, 3] },
    { step: "Books the appointment", value: 10, prefix: "Thursday, ", suffix: ":00", lines: [4, 5] },
    { step: "Updates your portal", value: 47, prefix: "Whole call: ", suffix: " seconds", lines: [6] },
  ] as { step: string; value?: number; prefix?: string; suffix?: string; text?: string; lines: number[] }[],
  lines: [
    { who: "agent", text: "Thank you for calling Willow Lane Clinic. I'm Iris, the clinic's virtual assistant. How can I help?" },
    { who: "caller", text: "Hi, could I book an acne consultation, Thursday morning if possible?" },
    { who: "agent", text: "Let me check the diary. On Thursday I have 9 AM, 10 AM or 11:30 free." },
    { who: "caller", text: "Ten, please." },
    { who: "agent", text: "So that's an acne consultation on Thursday at 10 AM for Hannah Lee. Shall I book it?" },
    { who: "caller", text: "Yes please." },
    { who: "agent", text: "That's booked. Is there anything else I can help with?" },
  ] as { who: "agent" | "caller"; text: string }[],
  results: [
    { title: "Booked into your diary", text: "Acne consultation · Thu 10:00 · Hannah Lee" },
    { title: "Saved in your portal", text: "Transcript and booking, the moment the call ends" },
  ],
  note: "An example with a fictional clinic and patient.",
};

// How it works (scroll timeline)
export const how = {
  eyebrow: "How it works",
  title: "Live in about two weeks. We do the set-up.",
  highlight: ["two", "weeks."],
  intro: "Your phone number stays the same, and your team sees everything.",
  steps: [
    { title: "We connect your practice system",
      text: "Our team links Iris to the practice management system you already use and loads your treatments, prices and answers." },
    { title: "You get a routing number",
      text: "Keep your clinic's number. Divert calls to your routing number whenever you choose: busy lines, after a few rings, or out of hours." },
    { title: "Iris answers",
      text: "She books, moves and cancels appointments, answers patients' questions and takes messages, day and night." },
    { title: "Your portal updates",
      text: "Every call, booking and message appears in your clinic's own portal the moment the call ends." },
  ],
};

// Your portal
export const portal = {
  eyebrow: "Your portal",
  title: "Your clinic's own portal.",
  highlight: ["own"],
  intro: "Updated the moment each call ends, and only ever showing your clinic.",
  points: [
    { title: "Messages to call back", text: "One click to ring the patient, one to mark it done." },
    { title: "Every call, word for word", text: "Read exactly what was said, and what a patient called about before." },
    { title: "New bookings and requests", text: "See what Iris booked, and confirm any requests in one click." },
    { title: "Iris gets better with you", text: "When patients ask something new, the portal tells you what to add." },
  ],
  caption: "The real portal, shown with an example clinic.",
};

// Why us / patient data (dark)
export const why = {
  eyebrow: "Patient data",
  title: "Looked after properly, in our own secure cloud.",
  highlight: ["own", "secure", "cloud."],
  intro: "Clinics trust us with their patients' calls. This is how we keep that trust.",
  items: [
    { icon: "badge", title: "Callers always know", text: "Iris says she's a virtual assistant at the start of every call." },
    { icon: "server", title: "AI we can name", text: "Iris runs in our own Amazon Web Services account. When she needs help understanding a caller, she uses Anthropic's Claude through Amazon's service, which doesn't keep calls or use them to train AI." },
    { icon: "map", title: "Stored in the UK", text: "Recordings, transcripts and bookings are stored on Amazon servers in London." },
    { icon: "lock", title: "Each clinic kept apart", text: "Every clinic's calls and bookings are stored separately. Logins only see their own clinic." },
    { icon: "trash", title: "Transcripts don't pile up", text: "Deleted automatically after 90 days, or sooner if you choose." },
    { icon: "file", title: "A proper agreement", text: "Every clinic signs a data processing agreement before Iris answers a call." },
  ],
  stats: [
    { value: 24, suffix: "/7", label: "answering, every day" },
    { value: 2, suffix: "", label: "callers at once, per clinic" },
    { value: 90, suffix: " days", label: "then transcripts are deleted" },
    { value: 0, suffix: "", label: "calls used to train AI" },
  ],
};

// Use cases (bento + lightbox). Each opens a short example call.
export const cases = {
  eyebrow: "Calls Iris handles",
  title: "The calls your desk gets every day.",
  highlight: ["every", "day."],
  intro: "Tap a call to read how it goes. All examples use a fictional clinic and patients.",
  items: [
    { title: "Booking at 9 PM", tag: "New booking", size: "big",
      lines: [["agent", "Willow Lane Clinic, this is Iris, the virtual assistant. How can I help?"],
              ["caller", "Can I book a mole check next week?"],
              ["agent", "I have Tuesday at 4 PM or Wednesday at 9:30. Which is better?"],
              ["caller", "Tuesday."],
              ["agent", "That's a mole check on Tuesday at 4 PM. Shall I book it?"]] },
    { title: "Moving an appointment", tag: "Reschedule", size: "small",
      lines: [["caller", "I need to move my appointment on Monday."],
              ["agent", "Of course. Can I take your date of birth?"],
              ["caller", "Fourth of May, 1988."],
              ["agent", "Thanks. I've found Monday at 2 PM. Would Wednesday at 2 PM suit?"]] },
    { title: "Where do I park?", tag: "Question", size: "small",
      lines: [["caller", "Is there parking near you?"],
              ["agent", "There's a pay-and-display car park on Mill Street, about two minutes' walk away."]] },
    { title: "Please call me back", tag: "Message", size: "small",
      lines: [["caller", "Could someone call me about my results?"],
              ["agent", "Of course. Can I take your name and the best number?"],
              ["caller", "Tom Reid, 07700 900123."],
              ["agent", "So Tom, on 07700 900123, would like a call back about his results. Is that right?"]] },
    { title: "Can I speak to someone?", tag: "Put through", size: "small",
      lines: [["caller", "Can I talk to a person, please?"],
              ["agent", "Of course. I'll put you through to the team now."]] },
    { title: "It sounds urgent", tag: "Safety", size: "wide",
      lines: [["caller", "I've got chest pain and I can't breathe properly."],
              ["agent", "That sounds like an emergency. Please hang up and call 999 now."]] },
  ] as { title: string; tag: string; size: "big" | "small" | "wide"; lines: ["agent" | "caller", string][] }[],
};

// Plans. TODO before launch: these prices are PLACEHOLDERS. Set your real ones here AND in the Iris platform's
// clinics/website_demo.py ("pricing" topic), so the website and Larkspur's phone agent say the same thing.
export const plans = [
  { name: "Starter", for: "One clinic that misses calls at busy times and after hours.", price: "£199", per: "a month",
    calls: "Up to 300 calls a month", cta: "Book a demo",
    features: ["Iris answers on your own number, diverted to your routing number", "Questions answered in your clinic's words",
               "Messages for your team, read back to the caller", "Booking requests your team confirms in one click",
               "Your clinic's own portal"] },
  { name: "Practice", for: "Clinics that want Iris booking straight into their diary.", price: "£349", per: "a month",
    calls: "Up to 800 calls a month", cta: "Book a demo", featured: true,
    features: ["Everything in Starter", "Connected to your practice management system", "Books, moves and cancels appointments",
               "Puts callers through to your team in opening hours", "Email alerts and a monthly report"] },
  { name: "Group", for: "Several sites, or more than 800 calls a month.", price: "Let's talk", per: "",
    calls: "Calls to suit your sites", cta: "Talk to us",
    features: ["Everything in Practice", "A Iris for each site, each with its own portal", "One overview for the whole group",
               "A named contact on our team"] },
];

export const everyPlan = [
  ["Set-up done for you", "We connect your system, load your answers and give you a routing number."],
  ["No long contract", "Month to month. Stop with a month's notice."],
  ["UK data, kept apart", "Patient data is stored in London, separate for every clinic."],
  ["Two calls at once", "Iris can answer two callers at the same time for each clinic."],
  ["Clear about being AI", "Iris tells every caller she's a virtual assistant."],
  ["Improves with you", "The portal shows what patients asked that Iris couldn't answer yet."],
];

// TODO before launch: these answers are placeholders too (set-up fee, what counts as a call, overage, VAT).
export const pricingFaqs = [
  ["Is there a set-up fee?", "No. Our team connects your practice system, loads your answers and gives you a routing number as part of your plan."],
  ["What counts as a call?", "Any call Iris answers, whatever happens on it. Calls your own team answers don't count."],
  ["What if we go over our calls?", "Iris keeps answering. If you go over two months running, we'll suggest the plan that fits and you decide."],
  ["Can we change plan or stop?", "Yes. Plans are month to month: change at any time, or stop with a month's notice."],
  ["Do prices include VAT?", "Prices are shown without VAT, which is added to your invoice."],
];

export const faqs = [
  ["Will patients know they're talking to an AI?", "Yes. Iris says so at the start of every call."],
  ["Do we have to change our phone number?", "No. You keep your number and divert calls to your Larkspur routing number when you want Iris to answer: when you're busy, after a few rings, out of hours, or all the time."],
  ["Which practice management systems do you work with?", "Tell us which one you use. Our team connects Iris to it so bookings go straight into your diary. If your system can't connect directly, Iris takes booking requests and your team confirms each one with a click."],
  ["What if a patient wants to speak to a person?", "During opening hours Iris can put them through to your team. Otherwise she takes a message, and your team sees it in the portal within seconds."],
  ["What if she mishears something?", "Iris reads back names, numbers, dates and times before she books anything, and every call has a transcript in your portal."],
  ["How long does it take to get started?", "About two weeks: a demo, a set-up week while we connect your system, then a short test while your team watches every call."],
];

// The live call with Larkspur's own AI agent
export const liveCall = {
  title: "Larkspur's AI agent · live",
  idle: "Ask us anything out loud, or ask our agent to be your clinic's receptionist and call as one of your patients.",
  tries: ["What do you provide?", "Be my clinic's receptionist", "How do my calls reach you?", "How much does it cost?", "Can someone call me for a demo?"],
  note: "Uses your microphone. The call isn't kept.",
};

export const contact = {
  eyebrow: "Book a demo",
  title: "Hear Iris answer as your clinic.",
  highlight: ["your", "clinic."],
  intro: "We'll set up a demo with your clinic's name, treatments and opening hours. Then you ring it and try to catch her out.",
  next: ["We reply within one working day to find a time", "A 20-minute call about how your phones work today",
         "You ring your demo, then decide. No commitment and no card details"],
};

export const cta = {
  title: "Stop sending patients to voicemail.",
  highlight: ["voicemail."],
  text: "Talk to our AI agent now, or book a demo set up as your own clinic.",
};
