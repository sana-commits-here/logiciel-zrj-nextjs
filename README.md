# Logiciel ZRJ Inc — Website

The multilingual (English, French, Arabic, Italian, Spanish) corporate website for Logiciel ZRJ Inc.
It is built with [Astro](https://astro.build): the shared header, footer and
`<head>` are written once, and Astro turns everything into plain static HTML,
CSS and JavaScript at build time. The published site has the same pages and
URLs as before (`about.html`, `fr/index.html`, ...).

---

## 1. Work on the site on your computer

You need [Node.js](https://nodejs.org) 22.23 or newer. Then, in this folder:

```bash
npm install        # once, installs Astro
npm run dev        # live preview at http://localhost:4321, reloads on save
```

Press `Ctrl + C` in the terminal to stop it.

---

## 2. Publish the site

```bash
npm run build      # writes the finished site to the dist/ folder
npm run preview    # optional: check the built site at http://localhost:4321
```

Upload **the contents of `dist/`** to the root of any static web host, for
example:

- **cPanel / shared hosting:** upload everything from `dist/` into `public_html`.
- **Netlify:** drag and drop the `dist/` folder onto <https://app.netlify.com/drop>.
- **Netlify, Vercel, Cloudflare Pages (connected to GitHub):** build command
  `npm run build`, output folder `dist`. The site then rebuilds on every push.

---

## 3. Folder structure

```
Logiciel ZRJ website/
├── src/
│   ├── layouts/BaseLayout.astro   Shared <head>, intro banner, top bar, header,
│   │                              mobile menu and footer (one copy for all pages)
│   ├── i18n/                      Header/footer wording per language:
│   │   └── en.json, fr.json, es.json, it.json, ar.json
│   ├── data/demo/                 Live demo data per language (home page)
│   └── pages/                     Page content (what sits inside <main>)
│       ├── index.astro            Home
│       ├── about.astro            About Us
│       ├── services.astro         Services & Solutions
│       ├── projects.astro         Projects
│       ├── faq.astro              FAQ
│       ├── insights.astro         Insights (sample articles)
│       ├── contact.astro          Contact Us / Request a Demo
│       └── fr/, ar/, it/, es/     The same pages in each language
├── public/                        Copied to the site as is
│   ├── css/styles.css             Base styles and layout
│   ├── css/redesign.css           Visual style layer (type, buttons, cards, rules)
│   ├── js/                        main.js, demo.js, projects.js, faq.js, contact.js
│   ├── images/                    Photos (WebP, three sizes each) and the world map
│   └── assets/                    Logo, favicon and fonts
├── astro.config.mjs               Astro settings (keeps the .html URLs)
└── package.json
```

---

## 4. Common edits

| What to change | Where |
| --- | --- |
| Menu, footer, top bar, "Request a Demo", "Back to top" wording | `src/i18n/<lang>.json` (one file per language) |
| Header or footer layout | `src/layouts/BaseLayout.astro` (applies to all 35 pages) |
| Page title and search description | the `meta` block at the top of the page file in `src/pages/` |
| Page text | the matching file in `src/pages/` (and its copies in `fr/`, `ar/`, `it/`, `es/`) |
| Live demo samples | `src/data/demo/<lang>.json` |
| FAQ answers (placeholders) | `src/pages/faq.astro` and its copy in each language folder |
| Phone, address, email | `src/layouts/BaseLayout.astro` and `src/i18n/*.json`; contact page details in `src/pages/**/contact.astro` |
| Colours, fonts, spacing | `public/css/styles.css`. The brand colours are defined at the top under `:root` |
| Images | replace the files in `public/images/` and keep the same names and sizes |

**When you change text, update every language.** The Arabic pages use
`dir="rtl"`; the right-to-left adjustments are at the end of
`public/css/styles.css`. Script messages (contact form, project carousel) are
translated in `public/js/contact.js` and `public/js/main.js`.

Page content is plain HTML inside the `.astro` files. If you add text with
curly braces `{ }`, write them as `&#123;` and `&#125;`, because Astro reads
braces as code.

A few pages use slightly different header or footer wording from the rest of
their language. These are kept as they were, in the `strings={...}` setting at
the top of those page files.

### Connect the contact form

The form currently runs in **demo mode**. It validates the fields and tells
the visitor that the message was *not* sent. To send real messages, open
`public/js/contact.js` and set:

```js
var FORM_ENDPOINT = "https://your-form-service.example/endpoint";
```

The endpoint must accept a JSON `POST` with the fields `firstName`,
`lastName`, `company`, `email`, `phone`, `subject` and `message`. Services
such as Formspree, Basin or your own serverless function work.

---

## 5. Speed: images, minifying and caching

- **Images:** after adding or replacing photos in `public/images/`, run
  `npm run optimize-images`. It re-compresses images only when that makes them
  clearly smaller, so it is safe to run again. Photos below the first screen
  load lazily (`loading="lazy"`); hero photos load first (`fetchpriority="high"`).
- **Minifying:** `npm run build` minifies the HTML, the bundled scripts and the
  files in `public/css` and `public/js` (`scripts/minify.mjs`).
- **Caching:** CSS and JS links carry a version (`styles.css?v=…`) that changes
  whenever the file changes, so browsers and CDNs can keep them for a year and
  still get updates at once. HTML is always rechecked. The rules are ready for
  each type of host:
  - Netlify and Cloudflare Pages: `public/_headers`
  - Vercel: `vercel.json`
  - cPanel / Apache: `public/.htaccess` (also turns on compression)
- **CDN:** Netlify, Vercel and Cloudflare Pages serve the site from a global
  CDN with compression automatically. On cPanel hosting, put the domain behind
  Cloudflare (free plan) to get the same.

---

## 6. Built-in behaviour to know about

- **Intro banner:** a short animated banner plays when someone opens the site
  and on every refresh. It does not replay when moving between pages.
- **Refresh on desktop:** refreshing any page on a desktop computer returns
  to the top of the home page, in the same language. Phones and tablets
  refresh in place. This rule is in the small `<script>` inside
  `<head>` in `src/layouts/BaseLayout.astro`.
- **Reduced motion:** visitors who turn off animations in their device
  settings see a calm version without the motion effects.
- **Browsers:** current Chrome, Edge, Safari and Firefox. A few scroll-linked
  effects only run in Chrome, Edge and Android browsers, and other browsers
  simply show the content without them.
