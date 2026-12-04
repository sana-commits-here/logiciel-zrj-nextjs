# Rebuild report — Logiciel ZRJ website

Astro site rebuilt as a Next.js 16 (App Router) + TypeScript + Tailwind v4 site, with GSAP
(ScrollTrigger, SplitText), Lenis, Motion and React Three Fiber. Same 7 pages in the same 5
languages (35 URLs), same content, same logo. Second round, at the client's request: bolder 3D
animation, more interactivity, modern photos (Dacia for Autoxia) and a softer, warmer palette.

---

## 1. Colour palette

Defined once as design tokens in `app/globals.css` (`@theme`).

At the client's request the palette was **softened and warmed a little**: a warmer charcoal, a
slightly muted lime and a warm cream background. The hues still come from the logo (charcoal
background `#1c232b`, flower `#95c838`); **the logo file itself is unchanged**.

| Token | Was | Now | Role |
| --- | --- | --- | --- |
| `ink` | `#1c232b` | `#25221e` | Muted dark sections |
| `ink-deep` | `#111827` | `#1a1815` | Dark sections, text on light backgrounds |
| `lime` | `#95c838` | `#a2c548` | Accent, buttons, highlights on dark |
| `paper` | `#fafaf7` | `#f7f4ec` | Page background |
| `paper-2` | `#f2f3ee` | `#eee9dd` | Alternate section background |
| `danger` | `#b91c1c` | unchanged | Form errors, "not met" status in the demo |
| `warning` | `#d97706` | unchanged | "Partial" status in the demo |

**Tints and shades**, for states and contrast:

| Token | Hex | Why |
| --- | --- | --- |
| `lime-700` | `#55711c` | Lime **text** on light backgrounds: 5.1:1 on paper, 4.6:1 on paper-2 (WCAG AA). Lime itself is too pale for text there. |
| `lime-300` | `#cbdf9a` | Button hover; land dots on the globe |
| `lime-100` | `#eef2dc` | Soft lime fills |
| `ink-800` | `#2f2b26` | Raised surfaces in dark mode; the globe's oceans |
| `ink-700` | `#3b3730` | Borders and hovers in dark mode; resting bars in the hero scene |
| `gray-50 … gray-800` | warm "stone" greys (`#fafaf9` … `#292524`) | Body copy, borders, muted text. `gray-600` on paper is 6.9:1. |

Dark mode (toggle in the header, which follows the system setting until chosen) reuses the same
tokens.

---

## 1b. Photos

All photos were replaced with modern photos from **Unsplash**, free to use under the
[Unsplash License](https://unsplash.com/license) (commercial use allowed, no permission or
attribution required; the footer still credits Unsplash). They are served from Unsplash's
image CDN (`images.unsplash.com`, allowed in `next.config.ts`), cropped to 1600 × 1066.
The ids below are in `content/site.ts`; each one is the photo's address on the CDN
(`https://images.unsplash.com/<id>`). The Autoxia project uses a photo of a recent **Dacia**
car, as requested.

| Where | Unsplash id | Shows |
| --- | --- | --- |
| Home hero | `photo-1551288049-bebda4e38f71` | Analytics charts on a laptop screen |
| Home "Challenge" | `photo-1583521214690-73421a1829a9` | Stacks of paper documents and folders |
| Home "Why", FAQ hero | `photo-1680459575585-390ed5cfcae0` | Three colleagues around a laptop |
| CTA bands | `photo-1758518731706-be5d5230e5a5` | Team meeting in a modern office |
| Contact hero | `photo-1497366754035-f200968a6e72` | Office hallway between glass rooms |
| Services hero | `photo-1564457461758-8ff96e439e83` | Data centre server rows |
| Compliance Checks | `photo-1754548930574-6a995e5eb5a7` | Hand ticking a checklist |
| Workflow Automation | `photo-1716191299980-a6e8827ba10b` | Blue industrial robot arm |
| Custom Integrations | `photo-1627398242454-45a1465c2479` | Code on a dark screen |
| Projects hero | `photo-1758691736483-5f600b509962` | Presenter with charts on a big screen |
| **Autoxia** | `photo-1697461132284-7f1110d1f061` | **Front of a blue Dacia with the Dacia logo** |
| Judixia | `photo-1767972159871-b9f5d320be2b` | Gavel on a closed book |
| Santixia | `photo-1758691462353-36b215702253` | Doctor showing a patient scans on a tablet |
| About hero | `photo-1522071820081-009f0129c71c` | Colleagues working on laptops |
| About story | `photo-1681949287382-052ea3954a51` | Colleagues in a sunlit office |
| About office | `photo-1631193816258-28b44b21e78b` | Open-plan office |
| Insight: beyond Excel | `photo-1587400563263-e77a5590bfe7` | Rising line graph on a screen |
| Insight: better decisions, Insights hero | `photo-1758691736545-5c33b6255dca` | Woman presenting a chart |
| Insight: smarter workflows | `photo-1655393001768-d946c97d6fd1` | White robotic arm |

The previous Wikimedia photo of a Dacia Jogger (CC BY-SA) and its credit are no longer used.
The new image descriptions (alt text) were written for each photo in all five languages.
**Before launch:** check the photos on unsplash.com once more (Unsplash can remove a photo, which
would break the image) or download them into `public/images/` (README, section 3).

---

## 2. Logo

- **Files:** `public/brand/logo.png` (1024 × 1024), `logo-mark.png`, `favicon.png` and
  `apple-touch-icon.png`. All four are the **unmodified originals**, restored from commit
  `eeec46a`. The later image-optimisation commit had resized and re-quantised the logo; that
  version was not used.
- **Where it appears:**
  - the header
  - the footer
  - the preloader (fades and scales in as a whole; the image itself is untouched)
  - the page transition (the mark fades and scales in between the slats)
  - the favicon and Apple touch icon
- It is only ever scaled proportionally through `next/image`. No redrawing, recolouring,
  cropping, filters or masks.
- **Paths:** set in `content/site.ts` (`LOGO`).

---

## 3. Interactive features and where they are used

| Feature | Where | Implementation |
| --- | --- | --- |
| Preloader with the original logo | First page of each visit, all pages | `components/animations/Preloader.tsx` (once per browser session) |
| 3D letter-flip headings | Section headings, all pages | `data-split` → `MotionOrchestrator`: GSAP SplitText; each letter flips up in 3D (Arabic: word by word, since its letters join). The home hero headline tips its lines up in 3D. |
| 3D "chaos to clarity" hero | Home hero | `HeroCanvas.tsx` (React Three Fiber): about 1,300 bars fly in from a scattered cloud and lock into a live, breathing 3D bar grid. The grid rises and turns lime around the pointer (with a moving lime light), a click sends a shockwave through it, the camera follows the mouse, and scrolling tilts the grid away and scatters it. Desktop only; loads on the first interaction or 4 s after load; static gradient fallback elsewhere. |
| Pointer-depth hero visual | Home hero | `HeroVisual.tsx` (layers move at different depths with the mouse) |
| Smooth scrolling | All pages | Lenis, driven by the GSAP ticker (`SmoothScroll.tsx`) |
| 3D scroll reveals | All pages | `data-reveal`: blocks rise and tip forward out of the page (`up`), swing in like a door (`flip`), or come forward from depth (`scale`); image masks wipe open. Batched and staggered. |
| Parallax | Page heroes, About, Services, Projects, home "Why", CTA bands | `data-parallax` |
| 3D photo cube | Home "Services" (pinned, 3 steps) | `ServicesScrolly.tsx`: the three service photos sit on the faces of a cube that turns to the next one at each scroll step |
| Pinned scrollytelling | Services "Approach" | `Approach.tsx` |
| Chaos-to-clarity scrub | Home "Challenge" | `Challenge.tsx` (scattered cards straighten as you scroll) |
| Words lighting up on scroll | About: mission and vision | `data-scrub-words` |
| Animated counters | Home "Why" stats | `data-counter` |
| Velocity-reactive ticker | Home, under the hero | `Ticker.tsx` |
| 3D cover-flow carousel | Home "Projects" | `ProjectsShowcase.tsx`: pinned horizontal scroll on desktop, where cards turn and recede in 3D as they leave the centre; swipe/drag with snap and buttons on touch and smaller screens |
| Sticky project progress rail | Projects page | `ProjectRail.tsx` |
| Custom cursor (with labels) | All pages, mouse/trackpad only | `Cursor.tsx` (off on touch and with reduced motion) |
| Magnetic buttons | Buttons site-wide, contact form submit | `data-magnetic` |
| 3D tilt cards with glare | Home "Why" and clients, Services "Approach", Projects, Insights cards, footer | `data-tilt`: deeper tilt, the card lifts toward the viewer, and a glare slides across it (elements marked `data-depth` inside a card can also be lifted off it) |
| Liquid image hover | Photos on Home, About, Services, Projects and Insights | `data-distort`: the photo under the pointer ripples like liquid (SVG turbulence + displacement, driven by GSAP); nothing runs at rest |
| Cursor spotlight | Every dark section and the footer | A soft lime glow follows the pointer |
| 3D flip cards | About "Values" | `AboutSections.tsx`: cards turn over on hover or keyboard focus to show the text on a lime back; on touch screens the text is on the front |
| 3D page transitions | All internal links | `PageTransition.tsx`: six ink slats swing shut in 3D, the logo mark fades in, the next page loads and the slats swing open |
| Header that hides on scroll | All pages | `Header.tsx`: hides scrolling down, shows scrolling up; transparent over dark heroes; reading-progress line |
| Full-screen mobile menu | Below 1280 px | `MobileMenu.tsx`: circular wipe from the button, staggered links, focus trap, Escape closes |
| Language switcher | Header (desktop) and mobile menu | `LanguageMenu.tsx`: stays on the same page in the other language |
| Dark mode | Header toggle | `ThemeToggle.tsx`: follows the system until chosen, remembered |
| Interactive compliance demo | Home "Live demo" | `LiveDemo.tsx`: React port of the original demo, plays once on view, then on demand |
| FAQ accordion | FAQ page | `FaqAccordion.tsx` (Motion height animation) |
| Contact form with live validation | Contact page | `ContactForm.tsx`: checks each field on leave, then live while typing; animated error messages; drawn-checkmark success state (Motion) |
| Interactive 3D globe | Contact page | `Globe.tsx` (React Three Fiber): the continents are the dots of the site's world map placed on a sphere, markers sit at each location's real latitude/longitude, arcs fly out from Montréal, an atmosphere glows round the edge. Drag to spin; hovering a location card or a marker turns the globe to that city and shows its name. Desktop only; elsewhere the flat map (`LocationsMap.tsx`: arcs, markers and cards that highlight each other). |
| Article card hover | Insights | 3D tilt, liquid photo, zoom and lime wash |

**Reduced motion:** with "reduce motion" set in the operating system, all of the above
falls back to static content. Smooth scroll, the preloader, the cursor, the transitions and
both 3D scenes are off (the contact page shows the flat map), and content is shown immediately. I verified this in the code
paths; it couldn't be emulated in the test browser.

---

## 4. Placeholders

Nothing was invented: no clients, figures, testimonials or team members were added.
Content that is not final:

1. **FAQ answers** (`content/<lang>/faq.ts`). The original site marked these as pending
   approval by Logiciel ZRJ. The on-page notice saying so was removed at the client's request;
   the answers themselves still need approval.
2. **Insights articles, dates and reading times** (`content/<lang>/insights.ts`). These are the
   original site's sample articles. The on-page notice and the "Sample insight" badges were
   removed at the client's request, so the site no longer flags them; the articles still need
   to be replaced or approved, and their dates still read "Date to be confirmed".
3. **Contact form delivery.** No mail service is connected: the form runs in an honest demo
   mode until `CONTACT_FORWARD_URL` is set (README, section 5).
4. **New interface wording and its translations** (`content/<lang>/common.ts`, keys from
   `form` to the end, and the new photo descriptions, `imageAlt`, in every page file). The demo-mode message comes from the old site. The other messages are
   new, written in English and translated into French, Arabic, Italian and Spanish by me:
   success/failure titles, validation messages, carousel and menu labels, the 404 text and
   "Send another message". **A native speaker should review them.**
5. **Production URL** `https://www.logicielzrj.com` (`lib/i18n.ts`, `SITE_URL`). It is used for
   canonical links, the sitemap and Open Graph; confirm it is the live domain.

---

## 5. Quality checks done

- **Type check and lint:** `tsc` and ESLint pass with no errors or warnings.
- **Build:** `next build` passes; all 35 pages are statically pre-rendered.
- **Checked in the browser** (after the 3D redesign: every page in headless Chrome with a
  software WebGL renderer, scrolled top to bottom, at 1440 and 375, in English and Arabic, light
  and dark; no horizontal overflow, no content left hidden, no broken images, no console errors;
  the hero scene, photo cube, cover-flow, liquid hover and globe were checked in screenshots):
  - widths: 1440 and 375 (plus header measurements at 1280 and 1536 in every language)
  - all 7 pages: no horizontal overflow, no stuck animations, no console errors
  - Arabic right-to-left
  - dark and light themes
  - mobile menu, language switcher, page transitions and the 404 page
  - contact form: validation, focus on the first error, the demo-mode success state
  - old `.html` redirects (308), the sitemap (35 URLs with hreflang) and robots.txt
- **SEO:**
  - per-page title, description, canonical and hreflang alternates
  - Open Graph and Twitter cards
  - Organization JSON-LD
  - a localised 404 marked `noindex`
- **Lighthouse,** production build run locally. The machine is noisy because the project
  folder is synced by OneDrive, so scores varied by up to ±10 between identical runs.

| | Accessibility | Best practices | SEO | Performance |
| --- | --- | --- | --- | --- |
| Desktop: inner pages (contact measured after the redesign: 96) | 100 | 100 | 100 | 96 – 99 |
| Desktop: home | 100 | 100 | 100 | 61 – 72 after the redesign (74 – 82 before) |
| Mobile (simulated slow 4G, 4× CPU): inner pages (contact after the redesign: 84) | 100 | 100 | 100 | 66 – 90 |
| Mobile: home | 100 | 100 | 100 | 62 after the redesign (60 – 69 before) |

**Performance is below the 90 target on mobile and on the desktop home page.** The bolder
animation costs a little on the home page, as expected.

- On mobile the limit is the amount of JavaScript (React + router + GSAP + Lenis, about 270 KB
  gzipped). Lighthouse's throttling model charges that download to the largest paint. The 3D
  scenes are not loaded on phones, so they do not add to this.
- On the desktop home page most of the blocking time is React and the start-up of the pinned
  sections. The 3D hero (three.js) loads after the first interaction or 4 s after load, so it
  stays off the critical path, but it can still land inside Lighthouse's measuring window.

Changes already made for this:

- static pre-rendering
- hero text painted from the first frame
- headings split lazily, just before they scroll into view
- below-the-fold animation set-up moved to idle time
- Motion removed from the shared header
- three.js loaded only on capable desktops, after the first interaction; the globe only when the
  contact page asks for it, and both scenes stop rendering when scrolled out of view
- the liquid hover filter only runs on the image under the pointer

Remaining options, each a trade-off with the brief:

- drop the preloader or Lenis on mobile
- swap the GSAP-driven reveals on mobile for CSS
- lazy-load home sections further down the page
- start the 3D hero only on the first interaction (no 4 s fallback)

Measure on the deployed Vercel URL with PageSpeed Insights first: CDN and network conditions
there differ from this local setup.
