# Logiciel ZRJ Inc — Website

The corporate website of Logiciel ZRJ Inc in five languages (English, French, Arabic, Italian,
Spanish), built with **Next.js (App Router) + TypeScript + Tailwind CSS**, with GSAP, Lenis,
Motion and React Three Fiber for the animation and interaction layer.

All 35 pages (7 pages × 5 languages) are pre-rendered as static HTML at build time.
English lives at the root (`/about`), the other languages under a prefix (`/fr/about`, `/ar/about`…).
Arabic is rendered right-to-left.

---

## 1. Run it on your computer

You need [Node.js](https://nodejs.org) **20.9 or newer**.

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>. The page reloads as you save files. `Ctrl + C` stops it.

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Production build (checks types, pre-renders every page) |
| `npm run start` | Serves the production build on <http://localhost:3000> |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check only |

---

## 2. Folder structure

```
app/                        Routes (Next.js App Router)
  [locale]/                 One folder per page; [locale] is en, fr, ar, it or es
    layout.tsx              <html>, fonts, header, preloader, page transitions, SEO JSON-LD
    page.tsx                Home
    about/ services/ projects/ faq/ insights/ contact/
    not-found.tsx           404 page (in the visitor's language)
  api/contact/route.ts      Contact form endpoint (see section 5)
  globals.css               Design tokens (colours, fonts), base styles, keyframes
  sitemap.ts, robots.ts     /sitemap.xml (with hreflang alternates) and /robots.txt
  fonts/                    Inter and Manrope (self-hosted through next/font)
components/
  sections/                 Page sections, one folder per page (home/, about/, …)
  ui/                       Small building blocks: Button, Link, Heading, Icon, …
  animations/               Preloader, page transitions, smooth scroll, cursor, motion hooks
  layout/                   Header, mobile menu, language menu, theme toggle, footer
content/                    ALL text and data of the site, typed
  types.ts                  The shape of every page's content
  site.ts                   Company details, phone numbers, images, map positions
  en/ fr/ ar/ it/ es/       One file per page per language (home.ts, about.ts, …, common.ts)
lib/                        Helpers: languages and URLs, SEO, GSAP setup, motion preferences
public/
  brand/                    The logo files, unchanged originals
  images/                   Photos (WebP), client logos, world map, videos, Open Graph image
proxy.ts                    Language routing (English without prefix, others with)
next.config.ts              Image settings, old .html URL redirects, caching and security headers
```

---

## 3. Editing content

Every word on the site comes from `content/<language>/<page>.ts`. Edit the text between the quotes
and save; nothing else needs to change. The files are typed, so `npm run typecheck` (or your
editor) points out a missing or misspelt field.

- **Interface wording** (menu, footer, buttons, form messages): `content/<language>/common.ts`.
- **Company details** shared by all languages (email, phone numbers, regional contacts, map
  positions, image paths): `content/site.ts`.
- **Inline formatting** inside text: `**bold**`, `*italic*`, `[link text](/contact)`.
- **Headings** written as a list of `lines` keep their line breaks; a line with `accent: true`
  is shown in lime.
- **Images**: the photos come from Unsplash and are listed in `content/site.ts` (`IMAGES`) by
  their Unsplash photo id; the CDN crops them to 1600 × 1066. To use your own photo instead, put
  the file in `public/images/…` and replace the entry with `{ src: '/images/…', width, height }`
  (its real size). `next/image` creates the smaller sizes automatically. Each photo's description
  for screen readers is the `imageAlt` text next to it in `content/<language>/<page>.ts`.
  The full list of photos and their sources is in `REPORT.md`.
- **Adding a page**: add a folder in `app/[locale]/`, a content file per language, the page key
  to `PAGES` in `lib/i18n.ts` (for the sitemap) and, if it belongs in the menu, to
  `components/layout/nav.ts`.

Content marked as a placeholder on the site (FAQ answers, sample Insights articles) is listed
in `REPORT.md`.

---

## 4. Editing colours and fonts

All colours are design tokens at the top of `app/globals.css`, in the `@theme` block:

```css
--color-ink: #25221e;       /* warm charcoal */
--color-ink-deep: #1a1815;  /* dark sections */
--color-lime: #a2c548;      /* softened lime */
--color-paper: #f7f4ec;     /* warm cream page background */
…
```

These are a slightly softer, warmer version of the logo's colours (the logo image itself is
unchanged). The 3D scenes (`components/sections/home/HeroCanvas.tsx`,
`components/sections/contact/Globe.tsx`) repeat a few of these hex values at the top of the file,
because WebGL cannot read CSS variables.

Change a value there and every use updates (Tailwind classes such as `bg-lime` or `text-ink`
are generated from these names). Light and dark mode map them to semantic variables
(`--bg`, `--fg`, `--fg-muted`, `--line`, `--accent-text`…) just below. Keep text colours at a
contrast of at least 4.5:1: lime on the light background is too pale for text, which is why
text uses the darker shade `--color-lime-700`.

Fonts are loaded in `app/[locale]/layout.tsx` (`next/font/local`) and named in `--font-sans`,
`--font-display` and `--font-mono`.

The logo files in `public/brand/` are the client's originals and must not be edited.

---

## 5. Connecting the contact form

The form validates in the browser and posts to `/api/contact`, which validates again and
filters bots (a hidden honeypot field).

Until a delivery service is configured, the form runs in **demo mode**: the visitor is told
clearly that the message was not sent and is given the phone number and email address.

To deliver messages, set the environment variable `CONTACT_FORWARD_URL` to an endpoint that
accepts a JSON `POST` (for example a Formspree or Basin form endpoint, or your own mail
function). The fields `firstName, lastName, company, email, phone, subject, message` are
forwarded to it. Locally, put it in `.env.local`:

```
CONTACT_FORWARD_URL=https://formspree.io/f/xxxxxxx
```

---

## 6. Deploying on Vercel

1. Push this repository to GitHub.
2. On <https://vercel.com/new>, import the repository. Vercel detects Next.js; keep the default
   settings (build command `next build`, Node.js 20 or newer).
3. Under **Settings → Environment Variables**, add `CONTACT_FORWARD_URL` if the form should
   deliver messages (see section 5).
4. Under **Settings → Domains**, add `www.logicielzrj.com` (the canonical address used in the
   sitemap, canonical links and Open Graph tags is set in `lib/i18n.ts` as `SITE_URL`).

Every push to the main branch then deploys automatically; other branches get preview URLs.

The old `.html` addresses (`/about.html`, `/fr/services.html`, …) redirect permanently to the
new ones, so existing links and search results keep working.

---

## 7. Accessibility and motion

- Every animation respects the visitor's **reduced motion** setting: content is shown
  immediately; smooth scrolling, the preloader, the 3D scenes, the cursor and the page
  transitions are switched off, and the contact page shows the flat map instead of the globe.
- The custom cursor, magnetic buttons, tilt, liquid image hover and the cursor spotlight only
  run with a mouse or trackpad. The About values print their text on the card on touch screens
  instead of flipping, and flip on keyboard focus too.
- The two WebGL scenes (home hero, contact globe) only load on capable desktop devices
  (no phones, no data-saver, enough memory and CPU cores); everyone else sees the static
  gradient and the flat map. Both are hidden from screen readers: all their information is also
  in the page text.
- Keyboard: skip link, visible focus styles, focus trapped in the mobile menu, Escape closes menus.
