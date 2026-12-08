# Rebuild report — Logiciel ZRJ website

Astro site rebuilt as a Next.js 16 (App Router) + TypeScript + Tailwind v4 site, with GSAP
(ScrollTrigger, SplitText), Lenis, Motion and React Three Fiber. Same 7 pages in the same 5
languages (35 URLs), same content, same logo. Second round, at the client's request: bolder 3D
animation, more interactivity, modern photos (Dacia for Autoxia) and a softer, warmer palette.
Third round, at the client's request ("unique and fresh, not very bold"): a new, light and airy
design. Thin display type, pill-shaped controls, a floating glass header, a drifting photo wall in
the hero, and quieter but richer motion. The heavy 3D pieces (3D hero, photo cube, cover-flow,
slat transitions) were removed; the contact globe stays.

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

All photos were replaced (this is the third-round set) with modern photos from **Unsplash**, free to use under the
[Unsplash License](https://unsplash.com/license) (commercial use allowed, no permission or
attribution required, so the site shows no photo credit). They are served from Unsplash's
image CDN (`images.unsplash.com`, allowed in `next.config.ts`), cropped to 1600 × 1066 (hero wall tiles: 800 × 1000).
The ids below are in `content/site.ts`; each one is the photo's address on the CDN
(`https://images.unsplash.com/<id>`). The Autoxia project uses a photo of a recent **Dacia**
car, as requested.

| Where | Unsplash id | Shows |
| --- | --- | --- |
| Home hero (wall) | `photo-1686061593213-98dad7c599b9` | Bright screen with data tables and a chart |
| Home "Challenge" | `photo-1531347334762-59780ece5c76` | White paper and paper clips on a desk |
| Home "Why", FAQ hero | `photo-1690383922009-477ea4edc20d` | Two colleagues on laptops in a bright office |
| Contact hero | `photo-1765371514743-45bd8e6c0a28` | Office with glass walls and plants |
| Services hero | `photo-1479839672679-a46483c0e7c8` | White modern building against a blue sky |
| Compliance Checks | `photo-1518976024611-28bf4b48222e` | Laptop and open notebook on a white desk |
| Workflow Automation | `photo-1531403009284-440f080d1e12` | Hand pinning cards to a process map |
| Custom Integrations | `photo-1518181835702-6eef8b4b2113` | Coiled white and grey cables |
| Projects hero | `photo-1483366774565-c783b9f70e2c` | White curved concrete building from below |
| **Autoxia** | `photo-1697461132284-7f1110d1f061` | **Front of a blue Dacia with the Dacia logo** |
| Judixia | `photo-1620342217727-32395770ea17` | Aisle between wooden library shelves |
| Santixia | `photo-1758691462878-6edc3d3da1be` | Doctor consulting a patient in a clinic office |
| Conduxia | `photo-1698047681432-006d2449c631` | Person reading a printed resume at a desk |
| About hero | `photo-1774853094610-89be6f1a7690` | Modern office with two desks and plants |
| About story | `photo-1724598340855-5a13537f67ac` | Laptop, open book and glasses on a desk |
| About office | `photo-1505860422494-8782515c5341` | Daylight through a skylight on white walls |
| Insight: beyond Excel | `photo-1686061592689-312bbfb5c055` | Screen showing a blue bar chart |
| Insight: better decisions, Insights hero | `photo-1686061594225-3e92c0cd51b0` | Screen showing data tables and charts |
| Insight: smarter workflows | `photo-1677506048148-0c914dd8197b` | Whiteboard with columns of sticky notes |

The home hero's drifting photo wall (`HERO_WALL` in `content/site.ts`) reuses several of the photos
above and adds seven more in the same light, airy style: `photo-1572635148687-307f8ca9b737`,
`photo-1600172454132-ada7faa101cf`, `photo-1741874092037-80951e183ce7` (Dacia steering wheel with
the Dacia logo), `photo-1625225230517-7426c1be750c`, `photo-1526235591527-15084c256bad`,
`photo-1517816743773-6e0fd518b4a6` and `photo-1570993492881-25240ce854f4`. The wall is decorative
(hidden from screen readers), so these have no alt text.

**Closing-band video (CTA bands on Home, About, Services, Projects):** "People Working in an
Office" by Kindel Media, [Pexels video 6773475](https://www.pexels.com/video/people-working-in-an-office-6773475/),
free under the [Pexels License](https://www.pexels.com/license/) (commercial use allowed, no
credit required). Original 3840 × 2160, 10 s. It is stored in `public/videos/` in three sizes,
with the (unused) audio track removed and no re-encoding: `office-team-2160.mp4` (26.7 MB),
`office-team-1080.mp4` (6.8 MB) and `office-team-720.mp4` (3.1 MB). The page plays the 4K file
only on screens at least 2400 real pixels wide (4K and most retina screens), 1080p on ordinary
desktops and 720p on phones. It loads only as the band comes near the screen and pauses off
screen. `office-team-poster.jpg` is the video's first 4K frame, shown until it plays, and
instead of it with reduced motion or data saver.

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
| Logo curtain | First page of a visit and every refresh | `components/animations/Preloader.tsx`: the original logo mark on a dark curtain with a progress line; the curtain is then pulled up off the page (curved lower edge) while the banner rises underneath |
| Rising, softly focusing headings | Section headings, all pages | `data-split` → `MotionOrchestrator`: GSAP SplitText; words rise out of their line and come into focus from a slight blur (Arabic: word by word) |
| Drifting photo wall | Home hero | `PhotoWall.tsx`: three columns of photos drift up and down at different speeds; scrolling speeds them up, and with a mouse the wall leans toward the pointer and the columns move at different depths. A frosted "live assessment" card ticks through its steps and a small chart redraws with each step. Pauses on hover and off screen. |
| Moving light | Home and page heroes | `HeroAura.tsx`: two soft colour washes drift slowly and follow the pointer |
| Smooth scrolling | All pages | Lenis, driven by the GSAP ticker (`SmoothScroll.tsx`) |
| Soft scroll reveals | All pages | `data-reveal`: blocks rise and come into focus from a slight blur (`up`), turn in gently (`flip`) or grow in (`scale`); image masks wipe open. Batched and staggered. |
| Refresh goes home | Every page, desktop and mobile | `lib/head-script.ts`: on a browser refresh, before anything is drawn, any page goes to the home page in the same language (`/`, `/fr`, `/ar`…) and opens at the top. Ordinary links and visits are unaffected. |
| Banner pull-up | Every page, on load and refresh | `globals.css` (`banner-pull-up`): the opening banner rises into place from below and settles to full size. Transform only, so it runs on the compositor without repainting. Waits for the preloader; scroll effects re-measure when it settles (`MotionOrchestrator.tsx`) |
| Opening photo frames | Page heroes, CTA bands | `PageHero.tsx`, `CtaBand.tsx`: a rounded photo opens to the full width and loses its corners as it scrolls into view, the photo drifting slower than the page |
| 4K video band | CTA bands | `CtaBand.tsx`: the 4K office video fades in over its own first frame, a soft band of light passes over it, and with a mouse it shifts toward the pointer |
| Parallax | About, Services, Projects, home "Why" | `data-parallax` |
| Stacking service cards | Home "Services" | `ServicesStack.tsx`: on large screens each card sticks and the next slides over it while the one underneath settles back; a simple list on small screens |
| Chaos-to-clarity board | Home "Challenge" | `Challenge.tsx`: scattered, blurred problem cards straighten into the solution as you scroll, or with a slider the visitor can drag; screen readers get plain lists |
| Pinned scrollytelling | Services "Approach" | `Approach.tsx` |
| Words lighting up on scroll | About: mission and vision | `data-scrub-words` |
| Bento grid with counters | Home "Why" | `Why.tsx`: photo tile with the quote on frosted glass, reason tiles and counting stats (`data-counter`) |
| Velocity-reactive ticker | Home, under the hero | `Ticker.tsx` |
| Project index with floating preview | Home "Projects" | `ProjectsList.tsx`: large thin project names; with a mouse a photo follows the cursor, leaning with the movement and wiping to the project under it, while the other rows fade back; photos inline on touch screens |
| Sticky project progress rail | Projects page | `ProjectRail.tsx` |
| Custom cursor (with labels) | All pages, mouse/trackpad only | `Cursor.tsx` (off on touch and with reduced motion) |
| Rolling pill buttons | Buttons site-wide | `Button.tsx`: the label rolls up to a copy of itself and the arrow badge turns on hover; magnetic (`data-magnetic`) |
| Tilt cards | Home "Why" and clients, Services "Approach", Projects, Insights cards, footer | `data-tilt`: a gentle tilt and lift with a soft glare |
| Liquid image hover | Photos on Home, About, Services, Projects and Insights | `data-distort`: the photo under the pointer ripples slightly (SVG turbulence + displacement); nothing runs at rest |
| Cursor spotlight | Every dark section and the footer | A soft lime glow follows the pointer |
| Flip cards | About "Values" | `AboutSections.tsx`: cards turn over on hover or keyboard focus to show the text on a lime back; on touch screens the text is on the front |
| Paper-curtain page transitions | All internal links | `PageTransition.tsx`: a curved sheet in the page colour sweeps up over the page, the logo mark fades in, the next page loads and the sheet lifts away |
| Floating glass header | All pages | `Header.tsx`: a pill-shaped bar that turns frosted once you scroll, hides scrolling down and shows scrolling up; the current page is a filled pill; reading-progress line |
| Full-screen mobile menu | Below 1280 px | `MobileMenu.tsx`: circular wipe from the button, staggered links, focus trap, Escape closes |
| Language switcher | Header (desktop) and mobile menu | `LanguageMenu.tsx`: stays on the same page in the other language |
| Dark mode | Header toggle | `ThemeToggle.tsx`: follows the system until chosen, remembered |
| Interactive compliance demo | Home "Live demo" | `LiveDemo.tsx`: React port of the original demo, plays once on view, then on demand |
| FAQ accordion | FAQ page | `FaqAccordion.tsx` (Motion height animation) |
| Contact form with live validation | Contact page | `ContactForm.tsx`: checks each field on leave, then live while typing; animated error messages; drawn-checkmark success state (Motion) |
| Interactive 3D globe | Contact page | `Globe.tsx` (React Three Fiber): continents as dots, markers at each location's real latitude/longitude, arcs from Montréal. Drag to spin; hovering a location turns the globe to it. Desktop only; elsewhere the flat map (`LocationsMap.tsx`). |
| Article card hover | Insights | Tilt, liquid photo, zoom and lime wash |

**Reduced motion:** with "reduce motion" set in the operating system, all of the above
falls back to static content. Smooth scroll, the preloader, the cursor, the transitions, the
drifting photo wall and the globe are off (the contact page shows the flat map), and content is
shown immediately. I verified this in the code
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
- **Checked in the browser** (after the third-round redesign: every page in headless Chrome,
  scrolled top to bottom, at 1440 and 375, in English and Arabic, light and dark: 28 runs with
  no horizontal overflow, no content left hidden, no broken images and no console errors; the
  photo wall, page heroes and right-to-left layout were also checked in screenshots):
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
- **Lighthouse,** production build run locally. The figures below are from the second round;
  the third round removed three.js from the home page, so the home figures should improve, but
  they have not been measured again yet. The machine is noisy because the project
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
  gzipped). Lighthouse's throttling model charges that download to the largest paint.
- On the desktop home page most of the blocking time was React, the start-up of the pinned
  sections and the old 3D hero. The 3D hero is gone in the third round; the photo wall is CSS
  animation over plain images.

Changes already made for this:

- static pre-rendering
- hero text painted from the first frame
- headings split lazily, just before they scroll into view
- below-the-fold animation set-up moved to idle time
- Motion removed from the shared header
- three.js now only used by the contact globe, loaded on capable desktops when the contact page
  asks for it; it stops rendering when scrolled out of view
- the liquid hover filter only runs on the image under the pointer

Remaining options, each a trade-off with the brief:

- drop the preloader or Lenis on mobile
- swap the GSAP-driven reveals on mobile for CSS
- lazy-load home sections further down the page

Measure on the deployed Vercel URL with PageSpeed Insights first: CDN and network conditions
there differ from this local setup.
