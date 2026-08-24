# KS Plumbing Services — website

A rebuild of the website for **KS Plumbing Services**, Portlaoise, Co. Laois.

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · no other runtime dependencies.

---

## The one rule this codebase enforces

**Nothing on this site says anything the business has not already said about itself.**

Every service, review, project, photograph and contact detail was taken from the
business's own website (https://www.ksplumbingservices.com/) on 23 August 2026 and
lives in one file:

> [`src/data/site.ts`](src/data/site.ts)

That file records each fact together with the part of the existing site it came
from, and lists — explicitly — what the business does **not** publish, so it never
creeps into the copy later.

### Deliberately absent

The existing website publishes none of the following, so this site states none of it:

| Not claimed | Not claimed |
| --- | --- |
| Email address | Opening hours |
| Years trading | Number of staff |
| Certifications, RGI, trade bodies | Insurance |
| Guarantees or warranties | Free quotes or estimates |
| Prices or special offers | Response times |
| 24/7 or same-day availability | Customer counts or ratings |
| Street address | Social media profiles |
| A WhatsApp number | Any service area beyond Portlaoise, Co. Laois |

Two consequences worth knowing about:

- **No star ratings anywhere.** The published testimonials carry no ratings, so
  the reviews are shown without them and the structured data omits
  `aggregateRating` and `Review` — inventing a rating would misrepresent the
  business to search engines.
- **WhatsApp is a contact *preference*, not a button.** The existing enquiry form
  offers WhatsApp as a preferred contact method, so the form keeps that option.
  There is no WhatsApp link or float button, because no WhatsApp number is
  published. If one is confirmed, add it to `src/data/site.ts` first.

### Changing the content

Edit `src/data/site.ts`. If you are adding a fact, add the source alongside it. If
there is no source, it does not go in.

---

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

```bash
npm run build && npm start   # production build
```

---

## The enquiry form

Enquiries are delivered by [Web3Forms](https://web3forms.com), which emails them
to the address registered against the account's access key. That is why no email
address appears anywhere in this codebase — the business does not publish one, and
Web3Forms does not need it to be in the source.

It works with no configuration: the access key is the default in
[`src/components/ContactForm.tsx`](src/components/ContactForm.tsx). Set
`NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` only to override it — after rotating the key,
or to point a staging deployment at a different inbox.

> **Do not add that variable to a host dashboard and leave it blank.** A
> defined-but-empty variable overrides the built-in key, and every submission
> goes out with an empty `access_key`. This broke the first live deployment. If
> you are not overriding the key, delete the variable rather than blanking it.
>
> `npm run build` now runs [`scripts/check-build.mjs`](scripts/check-build.mjs),
> which inspects the compiled bundle and fails the build if the form would ship
> without a usable key.

### Why the request comes from the browser

The submission is made client-side, and **the access key is therefore visible in
the page source**. That is not a shortcut — Web3Forms refuses server-side calls
below their Pro plan:

> This method is not allowed. Use our API in client side or contact support with
> server IP address (Pro plan is required)

Their keys are designed for this: a key only permits submissions to the form
endpoint, and cannot read past submissions or touch the account. If you would
rather the key never appeared in the page, that needs a Web3Forms Pro plan with
this server's IP allowlisted, after which the `fetch` can move into a route
handler.

### What the form does about spam and failure

- Requires a name, a phone number and a message.
- A honeypot field rejects bots, which are shown success so they do not learn
  they were caught. It is named `botcheck`, not something like `company`,
  because browser autofill and password managers target company and address
  fields — an autofilled honeypot would throw away a real enquiry.
- Field lengths are capped before anything is sent.
- If delivery fails, the visitor is told to call 087 690 3590 rather than the
  enquiry being silently swallowed.

**There is deliberately no "minimum fill time" check.** It is a common companion
to a honeypot, but it fails closed: when it misfires, a genuine enquiry is
discarded while the customer is told it was sent. For a plumbing business that is
a lost job and someone waiting for a call that never comes. A little more spam is
the better trade.

Switching provider means changing one `fetch` call.

### Testing the form

Cloudflare sits in front of the Web3Forms endpoint and challenges headless
browsers, so an automated submission from `scripts/` will fail with a 403 that has
nothing to do with the key. `scripts/interact.mjs` accounts for this: it asserts
that a *failed* delivery tells the visitor to phone instead. To test a real
delivery, submit the form from an ordinary browser window.

---

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero, services, trust, work, process, reviews, local area, FAQ, CTA |
| `/services` | The three service areas in full, each with a real job photograph |
| `/about` | Short and truthful — no invented company history |
| `/our-work` | The six published projects, filterable, with a lightbox |
| `/reviews` | Every published testimonial, word for word |
| `/contact` | Phone, location and the enquiry form |
| `/privacy-policy` | Rewritten for clarity from the business's existing policy |

`sitemap.xml`, `robots.txt`, canonical URLs, Open Graph and `Plumber`/`FAQPage`
structured data are all generated from the same data file.

---

## Photography

`raw-images/` holds the original job photographs downloaded from the existing
website; `public/images/` holds the web-sized versions.

```bash
npm run images   # regenerate public/images from raw-images
```

The script only resizes and re-encodes. Nothing is retouched, cropped or
composited — including the camera timestamps burned into some photos, which are
left alone because they are part of the genuine record. There is no stock
photography on the site: every photograph is one of the business's own jobs.

---

## Accessibility and motion

- Semantic landmarks, one `<h1>` per page, skip link, visible focus rings.
- The mobile menu and the gallery lightbox trap focus, close on `Escape`, lock
  page scroll and return focus to whatever opened them.
- The FAQ is built on `<details>`/`<summary>`, so it works without JavaScript.
- Scroll-reveals are gated behind a `js` class on `<html>`, so nothing is ever
  hidden from a visitor whose JavaScript did not run, and a frame-throttled sweep
  catches anything a fast scroll moves past. `prefers-reduced-motion` disables
  the transitions.
- Text contrast meets WCAG AA throughout.

---

## Development scripts

Helpers in `scripts/`, used to check the build in a real browser. They are not
part of the production bundle and need `npm run build && npm start` running on
port 4321 first.

| Script | What it does |
| --- | --- |
| `node scripts/interact.mjs <outDir>` | Exercises the menu, gallery, lightbox and form, and checks headings, landmarks and alt text on every page |
| `node scripts/console-check.mjs` | Reports console errors and hydration mismatches on every route — point it at `npm run dev`, which surfaces what the production build hides |
| `node scripts/frames.mjs <outDir> <route> <name> [w] [h]` | Captures a route as viewport-sized frames |
| `node scripts/audit.mjs` | Dumps the visible prose of every page for a factual re-check |
| `node scripts/diag.mjs [width]` | Reports horizontal overflow at a given width |
| `node scripts/lightbox-check.mjs <outDir>` | Confirms the lightbox paints its photograph |
| `node scripts/preview.mjs <outDir>` | Build, restart, screenshot in one go |

They drive Microsoft Edge through `puppeteer-core`; change the `EDGE` constant if
your browser lives elsewhere.

---

## A note on the Tailwind setup

`src/app/globals.css` opens with `@import "tailwindcss" source(none);` followed by
an explicit `@source "../../src"`. This is deliberate. With automatic source
detection, Tailwind scans the whole project, and stray text elsewhere — a Windows
path in a helper script was the real case — can be read as a class candidate,
fail to escape, and silently produce an empty stylesheet. Keep the explicit
source.
