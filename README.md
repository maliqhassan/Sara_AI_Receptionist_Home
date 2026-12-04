# Larkspur: the public website

The marketing website for Larkspur and Sara, its AI receptionist for UK clinics: home page with a **live call
with Sara** in the browser, "Book a demo" page with the enquiry form, and the privacy notice for that form.

It is one of three projects:

| Project | What it is | Who uses it |
|---|---|---|
| **this repo** | public website + enquiry form | anyone |
| back office (next) | enquiries, customers, routing numbers, clinic setup | you and your team |
| `ai_receptionist` | Sara herself + the clinic dashboard (all patient data) | clinics |

The website holds **no patient data** and has only one connection to anything else: the enquiry form sends
each enquiry to the back office.

## Run it

Needs Node.js 20+.

```
npm install
npm run dev        # http://localhost:4321 - updates as you save
npm run build      # checks the code, then builds the finished site into dist/
npm run preview    # serves dist/ to check the build
```

## Put it online

`npm run build` makes plain files in `dist/`. Any static host can serve them (for example Cloudflare Pages,
Netlify or a UK web server). Settings on the host:

- build command `npm run build`, output folder `dist`
- environment variables (see `.env.example`):
  - `SITE_URL`: the site's address, e.g. `https://www.yourdomain.co.uk`
  - `PUBLIC_ENQUIRY_URL`: the back office's enquiry address. Until it's set, the form asks visitors to
    email you instead (it never pretends an enquiry was sent).
  - `PUBLIC_DEMO_CALL_URL`: the live demo call, i.e. the Sara platform's `web_demo.py` at
    `https://<sara address>/api/demo-call`. Until it's set, the call panel says the live line opens soon.
    On the Sara platform, set `SARA_DEMO_ORIGINS` to this website's address.

## Before launch

- `src/site.ts`: company name, number, address, contact email, ICO registration number
- `src/pages/privacy.astro`: have the privacy notice checked; confirm the 24-month retention period
- Claims to confirm are true on launch day:
  - "Hosted in the UK" (home page): the Sara server must be in the UK
  - "From first call to live in about two weeks"
  - "We reply within one working day", "the demo takes about 20 minutes", "no commitment and no card details"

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
src/site.ts                    company details + navigation (edit these first)
src/styles/global.css          the whole design: colours, type, layout
src/layouts/Base.astro         page frame: header, footer, social sharing tags
src/pricing.ts                 the plans (PLACEHOLDER prices: set real ones here and in the Sara platform's
                               clinics/website_demo.py so the phone agent says the same)
src/pages/pricing.astro        the pricing page
src/components/Logo.astro      the Larkspur logo (voice mark + name); same mark as public/favicon.svg
src/components/LiveCall.astro  the live call with Sara (hero + pop-up): microphone, WebRTC, voice bars
src/components/CallLauncher.astro  "Talk to Sara" button on every page, opens the call in a pop-up
src/components/DayLine.astro   the 24-hour strip of calls
src/components/EnquiryForm.astro   the demo form (fields = the contract above)
src/pages/                     index (home), demo, privacy, 404, robots.txt
public/images/                 dashboard screenshot (fictional clinic, Ofcom drama numbers), sharing image
```

## Design notes

- Larkspur colours from the flower: deep indigo ink, one blue-violet for actions, a green stem for "live".
- Fonts (Instrument Serif, Hanken Grotesk) are bundled with the site, not loaded from a font company, so visitors'
  browsers never contact a third party. No cookies, no trackers.
- The only motion is Sara's voice bars: a gentle idle movement, and her real voice level during a call.
  None at all for visitors who turn off animations.
- The live call uses the visitor's microphone only after they press Start, and nothing is kept.
- No made-up testimonials, logos or statistics. The day line is labelled as an illustration.
