# Chelete Microlending

A production-ready microlending marketing and portal site for **Chelete Microlending (Pty) Ltd** — a South African microlender whose mission is to remove the barriers between a man and the chance to provide for his family.

The site mirrors the page structure and section rhythm of established non-profit microfinance sites (hero → impact stats → holistic approach → pillars → founder → "Join the movement" CTA), pivoted to a microlending context for men supporting families.

## Tech stack

- **Framework:** [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org/) + [Vite 8](https://vite.dev)
- **Styling:** hand-written CSS with custom properties (no framework dependency)
- **Fonts:** Lora (serif display) + Inter (sans) — loaded from Google Fonts
- **State:** in-memory React state (seed data in [`src/data.ts`](src/data.ts))

## Site structure

Public marketing pages:

| Page               | Purpose                                                                |
| ------------------ | ---------------------------------------------------------------------- |
| `landing`          | Hero, impact stats, holistic approach, pillars, founder, movement CTA  |
| `about`            | Mission, approach summary, FAQ                                         |
| `our-story`        | Timeline (2019 → today)                                                |
| `our-approach`     | Methodology (group lending, affordability, interest tiers, impact)     |
| `client-stories`   | Six real-life microloan stories                                        |
| `team`             | Leadership and operational team                                        |
| `partnerships`     | Partner organisations                                                  |
| `annual-reports`   | Historic reports (demo links)                                          |
| `join-us`          | Donate · Partner · Careers                                             |
| `services`         | Loan products + interest explainer                                     |
| `contact`          | Contact details + form                                                 |

Authenticated portal pages (demo):

| Page                                             | Role     |
| ------------------------------------------------ | -------- |
| `login`, `signup`                                | Public   |
| `dashboard`, `apply`, `my-loans`, `repayment`    | Borrower |
| `admin-dashboard`, `admin-loans`, `admin-users`  | Admin    |
| `profile`                                        | Any      |

## Running locally

```bash
npm install
npm run dev          # vite dev server
npm run build        # tsc -b + vite build → dist/
npm run preview      # serve built dist/
npm run lint         # eslint check
```

## Deploy

The output in `dist/` is a fully static SPA — deploy anywhere that serves static files.

**Netlify / Vercel / Cloudflare Pages:**

- Build command: `npm run build`
- Output directory: `dist`
- Add an SPA redirect so refreshes on any route serve `index.html`:
  - Netlify: create `_redirects` file in `public/` with `/*    /index.html   200`
  - Vercel: add `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }` to `vercel.json`

**Plain nginx:**

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

## Demo credentials

The login page preloads demo users — click any row to prefill the form (any password works).

- Borrower: `sipho@email.com`, `brian@email.com`, `jacob@email.com`
- Admin: `admin@chelete.co.za`

## Project layout

```
chelete/
├── index.html                 # SEO meta, OG tags, JSON-LD
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/                # site photos & illustrations
├── src/
│   ├── main.tsx               # React entry
│   ├── App.tsx                # Nav, all pages, portal
│   ├── App.css                # Component styles
│   ├── index.css              # Base tokens & typography
│   ├── data.ts                # Brand, Page union, seed data, copy
│   ├── loanInterest.ts        # Interest tier calculator
│   └── siteImages.ts          # Image paths
├── package.json
└── vite.config.ts
```

## Accessibility

- Skip-to-content link
- Semantic landmarks (`<nav>`, `<main>`, `<footer>`, `<article>`, `<section>`)
- Focus-visible ring using custom properties
- `prefers-reduced-motion` respected
- Alt text on all meaningful images
- Colour contrast meets WCAG AA

## Disclaimer

This repository is a **demonstration site**. It is not live Chelete onboarding; no loans, donations, or contact submissions are processed by real systems. Interest tiers, partner names, and impact statistics are illustrative.

---

© Chelete Microlending (Pty) Ltd — registered credit provider (NCR registration illustrative in this demo). Lending subject to affordability assessment and the National Credit Act (No. 34 of 2005).
