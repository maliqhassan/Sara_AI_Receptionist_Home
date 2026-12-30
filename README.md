# Larkspur: the public website

The marketing website for Larkspur and Iris, its AI receptionist for UK clinics: the home page with a **live call
with Larkspur's own AI agent** in the browser, pricing, "Book a demo" with the enquiry form, and the privacy notice.

Built with Next.js (App Router) + TypeScript, Tailwind CSS v4, `motion` for animation and `lucide-react` icons.
It is exported as plain files, so it needs no server of its own.

It is one of three projects:

| Project | What it is | Who uses it |
|---|---|---|
| **this repo** | public website + enquiry form | anyone |
| back office | enquiries, customers, routing numbers, clinic setup | you and your team |
| `ai_receptionist` | Iris herself + the clinic portal (all patient data) + `web_demo.py` (the website call) | clinics |

The website holds **no patient data**. It talks to two things: the enquiry form sends each enquiry to the back
office, and "Talk to Larkspur" opens a voice call with the Iris platform's `web_demo.py`.

## Run it

Needs Node.js 20+.

```
npm install
npm run dev        # http://localhost:3000 - updates as you save
npm run build      # builds the finished site into out/
npm start          # serves out/ to check the build
```

## Put it online

`npm run build` makes plain files in `out/`. Any static host can serve them (for example Cloudflare Pages,
Netlify or a UK web server). Settings on the host:

- build command `npm run build`, output folder `out`
- environment variables (see `.env.example`), set before building:
  - `NEXT_PUBLIC_SITE_URL`: the site's address, e.g. `https://www.larkspur.co.uk`
  - `NEXT_PUBLIC_ENQUIRY_URL`: the back office's enquiry address. Until it's set, the form asks visitors to
    email you instead (it never pretends an enquiry was sent).
  - `NEXT_PUBLIC_DEMO_CALL_URL`: the live call, i.e. the Iris platform's `web_demo.py` at
    `https://<sara address>/api/demo-call`. Until it's set, the call panel says the live line opens soon.
    On the Iris platform, set `SARA_DEMO_ORIGINS` to this website's address.

## Before launch

- `src/lib/site.ts`: company name, number, address, contact email, ICO registration number
- `src/lib/content.ts`: the prices are PLACEHOLDERS - set real ones here AND in the Iris platform's
  `clinics/website_demo.py` ("pricing" topic), so the website and the phone agent say the same thing
- `src/app/privacy/page.tsx`: have the privacy notice checked; confirm the 24-month retention period
- Claims to confirm are true on launch day:
  - "Hosted in London" and "AI we can name": the Iris server must be in London, and Claude must be used through
    Amazon Bedrock in our own AWS account (`SARA_CLAUDE=bedrock`). If Iris uses Anthropic's API directly instead,
    change "through Amazon Bedrock, so Anthropic never sees your calls" in `src/lib/content.ts`
  - "0 calls used to train AI" (`src/lib/content.ts`): confirm it against the AWS and Anthropic terms that apply
  - "Live in about two weeks", "2 callers at once", "transcripts deleted after 90 days"
  - "We reply within one working day", "a 20-minute call", "no commitment and no card details"

## The enquiry the form sends

`POST` to `PUBLIC_ENQUIRY_URL`, `Content-Type: application/json`. The back office must accept this shape
and allow this website's address in its CORS settings:

```json
{
  "name": "Priya Shah",
  "role": "Practice manager",
  "clinicName": "Willow Lane Skin Clinic",
  "email": "priya@example.co.uk",
  "phone": null,
  "clinicType": "Dermatology",
  "sites": "1",
  "practiceSystem": null,
  "message": "We miss calls at lunchtime",
  "consent": true,
  "page": "/demo",
  "sentAt": "2026-12-02T13:12:55.764Z"
}
```

Optional fields are `null` when empty. A `2xx` answer shows the visitor a thank-you; anything else shows
"That didn't send" with your email address. The form also has a hidden "website" field that people can't
see: if it's filled in, it was a bot, and nothing is sent.

## Where things are

```
src/lib/site.ts              company details, navigation, the two addresses above (edit these first)
src/lib/content.ts           ALL the words on the site, plus the plans and prices
src/app/globals.css          colours, fonts, textures, page transition (the design tokens)
src/app/layout.tsx           page frame: navigation, footer, progress bar, phone action bar, call pop-up
src/app/page.tsx             the home page: the order of its sections
src/app/pricing|demo|privacy the other pages; not-found.tsx is the 404 page
src/components/motion.tsx    the animation pieces every section uses (Reveal, SplitText, Counter, Magnetic...)
src/components/Chrome.tsx    reduced motion, scroll progress bar, phone action bar, the call pop-up
src/components/LiveCall.tsx  the live call with Larkspur's AI agent: microphone, WebRTC, voice bars
src/components/home/         the home page sections (hero, call demo, how it works, ...)
src/components/ContactForm.tsx  the demo form (fields = the contract above)
public/images/               portal screenshot (fictional clinic, Ofcom drama numbers), sharing image
```

## Design notes

- Larkspur colours: deep indigo ink, a blue-violet "signal" for actions, and the flower's green stem as the accent.
  Dark and light sections alternate down the page.
- Fonts (Space Grotesk for headings, Inter for text) are bundled with the site, not loaded from a font company,
  so visitors' browsers never contact a third party. No cookies, no trackers.
- Every animation respects the visitor's "reduce motion" setting: things appear without moving, the example
  call shows all its steps at once, and the moving strips stand still.
- The live call uses the visitor's microphone only after they press Start, and nothing is kept.
- No made-up testimonials, logos or statistics. Example calls and the day strip are labelled as illustrations.
