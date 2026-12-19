# Webcraft Digital Solution — Agency Website

A complete, production-quality static website for **Webcraft Digital Solution**
("Your Digital Growth Partner"). Original design and copy in the agency's own
navy/cyan brand theme, inspired by the structure/features of a reference agency
site. No third-party text, images, reviews or stats were copied.

## Files

- `index.html` — page structure (semantic HTML, meta/OG tags)
- `styles.css` — all styling, animations, responsive layout
- `app.js` — **CONFIG at the top** + all data (services, portfolio, pricing,
  FAQ…) and interactions
- `assets/cover.png` — Webcraft Facebook cover (hero / about / OG image)
- `assets/favicon.svg` — W-monogram favicon

No build step, no framework. Only external request is Google Fonts, with
system-font fallbacks, so the site also works offline.

## Run locally

```bash
cd webcraft-digital-solution
python3 -m http.server 8000
# open http://localhost:8000
```

(Opening `index.html` directly also works.)

## Host it (free options)

- **GitHub Pages:** create a repo, push these files, enable Pages on `main`.
- **Vercel:** import the repo / drag the folder in — no settings needed.
- Any static host works; there is no server code.

## ⚠️ Alex — confirm before publishing

1. **Prices** — packages currently show *starting from* **BDT 25,000 / 35,000 /
   50,000** as placeholders. Confirm or change them in `CONFIG.prices`
   at the top of `app.js`.
2. **Contact info** — phone, WhatsApp, email, address and hours are **not**
   shown because they were not supplied yet. Add them in `CONFIG`
   (top of `app.js`) and they appear automatically in the contact band and
   footer. Until then, all contact buttons go to Messenger / Facebook /
   Instagram.
3. **Real reviews** — the Client Experience section uses honest commitment
   cards (no fake names/ratings). Replace them with real client reviews in
   `COMMITMENTS` in `app.js` as projects complete.
4. **Portfolio** — shows Webcraft's own site, TaskFlow (live), LI Forge
   (private client project, no link), plus clearly-labelled demo concepts.
   Add real client work to `PROJECTS` in `app.js`.

## How the quote form works

There is no backend. On submit the form validates, copies the enquiry text to
the visitor's clipboard, shows a success message, and opens Messenger
(`m.me/webcraftdigitalsolution`) so the visitor can paste & send. If you later
want email delivery, point the form at a service like Formspree.

## Features

Preloader, scroll-progress bar, mega-menu + mobile slide-in menu, animated
hero with counters and floating badges, tools marquee, downloadable company
profile (generated client-side), 6 data-driven service detail views
(hash-routed, e.g. `#service-seo`), filterable/searchable portfolio with
Load More, 9 industry cards that prefill the quote form, tech marquee wall,
12 feature cards, 4-step process, 3-tier pricing, animated percentage rings,
commitment cards, why-choose-us, agency-vs-freelancer with expandable
comparison, 12-question FAQ accordion, success-story marquee, platform
marquees, final CTA, 4-column footer, floating Messenger/Facebook buttons,
side consultation tab, back-to-top, scroll-reveal animations, reduced-motion
support, fully responsive.
