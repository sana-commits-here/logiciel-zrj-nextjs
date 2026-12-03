# Logiciel ZRJ Inc — Website

The multilingual (English, French, Arabic, Italian, Spanish) corporate website for Logiciel ZRJ Inc.
It is a plain static site: HTML, CSS and JavaScript only. There is nothing to
install and no build step.

---

## 1. View the site on your computer

### Option A: open the file (quickest)

Double-click `index.html`. The site opens in your browser.

> Unzip the folder first. Opening `index.html` from inside a ZIP shows the
> page without its styles and images.

### Option B: run a local web server (recommended)

A local server behaves exactly like the live website (page transitions,
language links and deep links all work as they will online). Use whichever
of these you already have.

**Python** (built into most computers):

```bash
cd "Logiciel ZRJ website"
python -m http.server 8000
```

**Node.js:**

```bash
cd "Logiciel ZRJ website"
npx serve .
```

**VS Code:** install the **Live Server** extension, open this folder,
right-click `index.html` and choose **Open with Live Server**.

Then open <http://localhost:8000> (or the address the tool prints) in your
browser. Press `Ctrl + C` in the terminal to stop the server.

---

## 2. Publish the site

Upload **the contents of this folder** (not the folder itself) to the root of
any static web host, for example:

- **cPanel / shared hosting:** upload everything into `public_html`.
- **Netlify:** drag and drop this folder onto <https://app.netlify.com/drop>.
- **GitHub Pages, Cloudflare Pages, Vercel:** deploy this folder as a static
  site, with no build command and the root folder as the output.

`index.html` must sit at the top level of the website.

---

## 3. Folder structure

```
Logiciel ZRJ website/
├── index.html        Home
├── about.html        About Us
├── services.html     Services & Solutions
├── projects.html     Projects
├── faq.html          FAQ
├── insights.html     Insights (sample articles)
├── contact.html      Contact Us / Request a Demo
├── fr/               French version of every page (same file names)
├── ar/               Arabic version (right-to-left)
├── it/               Italian version
├── es/               Spanish version
├── css/styles.css    All styles
├── js/
│   ├── main.js       Shared behaviour: menu, animations, intro banner
│   ├── projects.js   Projects page progress tracker
│   ├── faq.js        FAQ accordion
│   └── contact.js    Contact form and location map
├── images/           Photos (WebP, two sizes each) and the world map
└── assets/           Logo, favicon and fonts
```

---

## 4. Common edits

The English pages are in the root folder; the other languages are in `fr/`,
`ar/`, `it/` and `es/` (same file names). **When you change text, update every
language.** The Arabic pages use `dir="rtl"`; the right-to-left adjustments
are at the end of `css/styles.css`. Script messages (contact form, project
carousel) are translated in `js/contact.js` and `js/main.js`.

| What to change | Where |
| --- | --- |
| Page text | the matching `.html` file (and its copies in `fr/`, `ar/`, `it/`, `es/`) |
| FAQ answers (placeholders) | `faq.html` and its copy in each language folder. Remove the "placeholder" notice once the answers are approved |
| Sample articles | `insights.html` and its copy in each language folder |
| Phone, address, email | search all `.html` files for `+1 514-416-9098`, `+33761485100`, `+212624165074`, `Montréal, Canada` or `services@logicielzrj.com` |
| Colours, fonts, spacing | `css/styles.css`. The brand colours are defined at the top under `:root` |
| Images | replace the files in `images/` and keep the same names and both sizes (`-800` and `-1600`) |

### Connect the contact form

The form currently runs in **demo mode**. It validates the fields and tells
the visitor that the message was *not* sent. To send real messages, open
`js/contact.js` and set:

```js
var FORM_ENDPOINT = "https://your-form-service.example/endpoint";
```

The endpoint must accept a JSON `POST` with the fields `firstName`,
`lastName`, `company`, `email`, `phone`, `subject` and `message`. Services
such as Formspree, Basin or your own serverless function work.

---

## 5. Built-in behaviour to know about

- **Intro banner:** a short animated banner plays when someone opens the site
  and on every refresh. It does not replay when moving between pages.
- **Refresh on desktop:** refreshing any page on a desktop computer returns
  to the top of the home page, in the same language. Phones and tablets
  refresh in place. This rule is at the top of every page, in the small
  `<script>` inside `<head>`.
- **Reduced motion:** visitors who turn off animations in their device
  settings see a calm version without the motion effects.
- **Browsers:** current Chrome, Edge, Safari and Firefox. A few scroll-linked
  effects only run in Chrome, Edge and Android browsers, and other browsers
  simply show the content without them.
