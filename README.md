# SkillDev Academy

Premium, bilingual (বাংলা default + English) static website for **SkillDev Academy** — Abacus, Phonics, Language Learning, Visa Process, Air Ticketing, School Programming and Software Development training.

- Live domain (planned): <https://skilldev.org>
- Hosting: GitHub Pages (static files only — no backend, no build step required)
- Stack: HTML5, CSS3 (design tokens, no gradients), vanilla ES6+ modules, LocalStorage, Intersection Observer, inline SVG icons
- Tagline: *Brain আপনার, বিকশিত করার দায়িত্ব আমাদের।*

---

## Project structure

```text
.
├── index.html                 Home
├── 404.html                   Custom 404 (works on custom domain and github.io/<repo>)
├── CNAME                      skilldev.org
├── sitemap.xml, robots.txt, manifest.webmanifest, .nojekyll
├── pages/                     about, founder, courses, course (data-driven), free-class,
│                              cart, favourites, checkout, contact, privacy, terms, refund
├── assets/
│   ├── logo/                  logo (PNG/SVG), favicon, app icons, og-image
│   ├── payment/bkash-qr.png   the supplied bKash Bangla QR (never generated)
│   └── images/{hero,courses,founder}/
├── css/                       tokens.css, base.css, components.css, pages.css, abacus.css (simulator page only)
├── js/
│   ├── config.js              site constants: phone numbers, domain, MODES, social links, founder photo
│   ├── main.js                bootstrap, SEO meta, JSON-LD, reveal animations
│   ├── actions.js             global delegated actions (favourite / add to cart / qty / variant)
│   ├── core/                  abacus-engine (pure Soroban logic), abacus-sound, i18n, store (cart + favourites), pricing, modes, routes, icons, toast, whatsapp
│   ├── data/                  courses.js, categories.js, content.js, ui.js  (all copy + fees live here)
│   ├── components/            header + mega menu, footer, cart drawer, cards, faq, forms, illustrations
│   ├── pages/                 one module per page (render / mount / meta / structuredData); abacus-simulator.js
│   └── services/order.js      how an enrol request leaves the browser (WhatsApp today, API later)
├── tools/build-pages.mjs      regenerates the thin HTML shells + sitemap/robots/manifest/CNAME
└── tests/                     jsdom smoke test, business-logic test, Soroban engine + simulator interaction test (npm test)
```

## Features

- **Bilingual**: Bangla by default, one-click English toggle (persisted); the page re-renders in place and keeps typed form values.
- **Mega menu** with the 7 categories and their courses; mobile accordion navigation; accessible (keyboard, Esc, aria).
- **Courses & fees exactly as specified** (see `js/data/courses.js`):
  Abacus ৳1,000/month (8 levels × 3 months) · Phonics — contact for fee · Chinese / Korean / Japanese ৳5,000 ·
  Visa Process and Air Ticketing Online ৳5,000 / Offline ৳15,000 · School Programming ৳1,000/month (6 months) ·
  Software Development from ৳10,000 (6 packages). No price is invented — unpriced courses say "Contact for fee".
- **Abacus & Phonics featured** on the home page; **Free Class booking** promoted in the announcement bar, hero, a dedicated home band, every course page and the footer.
- **Korean Language & EPS-TOPIK Preparation (EPS-KLT)** (`korean-eps` in `js/data/courses.js`): a separate course next to the basic Korean course, with an EPS introduction, 9 modules (Hangul → mock tests), a beginner-to-exam learning path, fees Online ৳10,000 / Offline ৳30,000 (offline stays "coming soon" until `SITE.modes.offline` is enabled), an enrolment CTA and a clear "no employment / visa guarantee" notice. Duration is intentionally "Contact for details".
- **Interactive Abacus Simulator** (`pages/abacus-simulator.html`): a Soroban with 1 upper (5) + 4 lower (1) beads per rod, 3-13 configurable place-value rods, mouse / touch / keyboard control, live numeric display, a 10-step guided lesson, practice (show the number, addition, subtraction, random mix) with instant feedback, score and streak, free play, reset and an optional sound toggle. Linked from the Abacus course page and the Abacus card on the home page.
- **Exclusive Free Student Benefits** (home page + every course page, `js/components/student-benefits.js`, copy in `js/data/benefits.js`): enrolled students get free, privately provided access to the Academy's own *Special Brain Development Games* and *IELTS & Spoken English* apps. Shown as app-style cards with a "FREE for Enrolled Students" label. There are deliberately **no** APK / Google Play / download links; `tests/logic.mjs` enforces that. Access is handed out by the Academy after enrolment (no login or backend).
- **Founder profile** (Mahbub Mahi) with BUET / ILO / LICT / BCC / international experience.
- **Course modes: Online · Offline · Hybrid** built in from day one. Only **Online** is open today (`SITE.modes` in `js/config.js`). Closed modes show "Coming soon" and cannot be added to the cart.
- **Cart & favourites** in LocalStorage (no duplicates, months selector for monthly courses, variants, cross-tab sync, instant header counters), cart drawer, toasts.
- **Checkout**: manual **bKash Send Money 01719023054** with the supplied QR; student form (name, mobile, optional email, Transaction ID) → **WhatsApp +880 1818-120900** enrol request. The site never claims a payment is verified or an enrolment confirmed.
- **Free class / contact forms** → WhatsApp message.
- SEO: per-page title / description / Open Graph / canonical, JSON-LD (EducationalOrganization, Course), sitemap, robots, manifest.
- Accessibility & performance: semantic HTML, skip link, focus management, `prefers-reduced-motion`, lazy images, no framework, no build step.

## Run locally

ES modules do not work from `file://`, so serve the folder:

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

Optional tests (Node 18+):

```bash
npm install
npm test        # every page in both languages + links/assets, cart/pricing/i18n, Soroban engine, simulator mouse/touch/keyboard
```

## Deploy to GitHub Pages

1. Push this repository to GitHub (`main` branch).
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `/ (root)`**.
3. Wait for the green deployment; the site is available at `https://<user>.github.io/<repo>/` (all links are relative, so project sites work).

### Custom domain `skilldev.org`

1. The `CNAME` file in this repo already contains `skilldev.org`.
2. In the DNS panel for **skilldev.org** add (apex domain, so A records, not a CNAME):

   | Type  | Host / Name | Value                                                                  |
   |-------|-------------|------------------------------------------------------------------------|
   | A     | `@`         | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
   | CNAME | `www`       | `mahbub06ru4.github.io`                                                |

3. In **Settings → Pages → Custom domain** enter `skilldev.org`, save, wait for the DNS check, then tick **Enforce HTTPS**.
4. DNS can take from a few minutes up to 24 hours to propagate.

## Everyday edits

| I want to… | Edit |
|---|---|
| Change a fee / description / syllabus | `js/data/courses.js` |
| Change UI text (Bangla/English) | `js/data/ui.js`, `js/data/content.js` |
| Open Offline or Hybrid classes | `js/config.js` → `modes: { online: true, offline: true, hybrid: false }` |
| Add the founder portrait | put the file in `assets/images/founder/` and set `founderPhoto` in `js/config.js` |
| Add social links | `social` in `js/config.js` (empty ones are hidden) |
| Replace placeholder testimonials | `HOME.testimonials` in `js/data/content.js` — only add real, permitted testimonials |
| Change simulator lessons / wording | `LESSONS` in `js/core/abacus-engine.js` and the copy in `js/data/abacus-sim.js` |
| Add a new page | add it to `tools/build-pages.mjs` + `js/pages/` + `LOADERS` in `js/main.js`, then `node tools/build-pages.mjs` |

## Honest limitations of a static site

- No central database: orders/free-class requests are WhatsApp messages; there is **no automatic payment verification** — the team checks the bKash Transaction ID manually.
- Cart and favourites live in the visitor's browser only (not synced across devices).
- Legal pages (Privacy, Terms, Refund) are **drafts** and should be reviewed before launch.
- Testimonial and some marketing blocks are placeholders until real content is available. No guarantees (visa, job, certification) are made anywhere.

## Future backend / external services

| Need | Suggested service |
|---|---|
| API + admin panel | Laravel (or Node) REST API with `POST /api/orders`; plug it in via `setOrderGateway()` in `js/services/order.js` |
| Database | MySQL / PostgreSQL |
| Online payment | bKash Payment Gateway (tokenized checkout) or SSLCommerz / aamarPay |
| Auth (student/parent login) | Laravel Sanctum / Firebase Auth |
| Email / SMS | Mailgun / SES, local SMS gateway (e.g. BulkSMSBD) |
| File storage | S3-compatible object storage / Cloudflare R2 |
| Live classes | Zoom / Google Meet API |
| Analytics / monitoring | Plausible or GA4, Sentry |
| Forms without a backend (interim) | Formspree / Google Forms |
