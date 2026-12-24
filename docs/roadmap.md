# Roadmap

Work goes in this order: content first, then the technical rebuild, then identity and visual polish. Each phase ends with its exit criteria met and this file updated.

**Current phase: Before launch** (phases 1 to 5 are done; phase 6 waits for a domain). Updated 2026-11-30.

---

## Phase 1 — Planning and docs ✅

- [x] Choose the stack ([decisions.md](decisions.md))
- [x] Write the brief ([brief.md](brief.md))
- [x] Save the Veracode-style prototype on `prototype-v1`
- [x] Set up `CLAUDE.md` so new sessions start with context

## Phase 2 — Content ✅

Collect and write everything the site will say, in English and Arabic. The checklist and the open questions are in [content.md](content.md).

Progress (2026-10-28):
- [x] Ground rules, positioning, audience and services agreed
- [x] Old content reviewed and cut; new experience and projects drafted in both languages
- [x] URL layout decided (D10: Arabic at `/`, English at `/en/`)
- [x] Drafts in sections 1 to 5 accepted as the working copy for the build. The wording review moves to [Before launch](#before-launch-real-assets).
- [x] About: "How I work" approved, no "Now" line, no graduation year (all revised on 2026-11-30, see phase 4)
- [x] Site copy drafted (navigation, buttons, section titles, footer)

Moved to [Before launch](#before-launch-real-assets): the wording review and the CV.

Deferred to after the rebuild (agreed 2026-10-28): the profile photo, the founder's testimonial text and the portal screenshots. The build uses clearly marked placeholders for these until Abdullah sends them (see [Before launch](#before-launch-real-assets)).

**Exit:** met on 2026-10-28. Every section has a working draft with no invented numbers; the deferred assets have placeholders.

## Phase 3 — Rebuild foundation ✅

A working Astro site with real content and a plain, temporary design.

- [x] Scaffold Astro with TypeScript and Tailwind v4, and remove the old React/Vite code
- [x] Content collections and schemas for services, projects, experience and site settings
- [x] i18n routing (`/` Arabic, `/en/` English, per D10), RTL, language switcher that keeps the current section
- [x] Theme toggle (system default plus remembered choice, no flash on load)
- [x] SEO: per-language titles and descriptions, `hreflang`, Open Graph image, sitemap, `robots.txt`
- [x] Icons inlined at build time, self-hosted fonts (D11)
- [x] GitHub Actions deploy workflow; `dist/` no longer committed
- [x] Rewrite README for the new stack
- [x] Merged into `main` and live on GitHub Pages, deployed by GitHub Actions (2026-10-28)

Temporary in this phase: the font, the colors, the OG image (`public/og.png`, English text only) and the favicon. The identity phase replaces them. The old CV is still in `public/` but no longer linked; the CV buttons stay hidden until the new CVs exist.

**Exit:** live on GitHub Pages and meeting the [quality bar](brief.md#quality-bar), apart from motion.

## Before launch: real assets

One review session with Abdullah after the build and right before the site is shared publicly: final wording, then the real assets in place of the placeholders.

- [ ] Review the wording of every section and the site copy, in both languages, on the built site
- [ ] Rewrite the CV in English and Arabic from the final wording (with the graduation year, 2027, written as "Class of 2027")
- [ ] Bookshop system: confirm it has been delivered, and whether a result line can say it's in use

- [x] Profile photo for About (2026-11-30, see phase 4). Its background was cut out automatically, so check the edges at the review.
- [ ] Founder's testimonial text for project 1. No placeholder text until it arrives (2026-12-24)
- [x] Portal screenshots, redrawn as a mockup with fictional data (the academy, bookshop and weekly dashboard mockups, phase 4)

## Phase 4 — Identity and design ✅

Content revision before design (2026-11-30), from Abdullah's notes on the live site:
- [x] Remove the GitHub link and the footer's source link; external links open in a new tab; email opens Gmail with no address shown
- [x] Availability on; graduation year (2027) in About
- [x] Rewrite About and "How I work" around Abdullah and real project facts; drop internal details from every project
- [x] Experience without dates, as achievements with metric badges; the consulting role ended on 2026-11-30
- [x] Academy project rewritten as the full operations platform; bookshop order system added as a featured project
- [x] All site copy moved into YAML (`src/content/copy/copy.yaml`, D12); the tab title is the name and the role

Revision after Abdullah's review (2026-11-30), on `rebuild`:
- **Colors:** the green and yellow are gone (they felt tied to the academy). The palette is now ink blue with a cyan "live" accent, generated from two hue numbers in `global.css` (D14, rewritten).
- **Hero:** the circular orbit was replaced by a picture of connected systems (D15, rewritten in the second revision below). The WhatsApp button's gloss stays (he liked it).
- **Logo:** the yellow dot is replaced by a mark (`Logo.astro`), also the favicon (`public/favicon.svg`). Abdullah chose option B, the Z drawn as a route; the second revision below makes it an A as well. The OG image was redrawn in the new palette, in both languages.
- **Projects:** the "Visit the live site" link is a primary button with the domain; the related-project link sits under it in plain text.
- **Experience:** points describe how I work (detail, automation, the user's daily flow) instead of one project; the real time savings are badges that say what they refer to.
- **About:** graduation reads "Class of 2027".
- **Contact wording:** "Start a chat on WhatsApp" and "Send an email".
- Waiting for Abdullah's photo for About (the placeholder is still there).

Second revision after Abdullah's review (2026-11-30), on `rebuild`:
- **Logo:** the Z's diagonal is also the left leg of an A, and seven dots complete the A (the right leg, then the crossbar). They light up one after another when the page opens and end with a ring from the last node. Same drawing in the favicon and the OG image.
- **Logo, back to the plain Z (2026-11-30):** Abdullah did not like the A-with-dots versions, so the mark is the plain Z with two nodes again (the start node, and the end node that sends out a ring twice when the page opens). Same drawing in the favicon and the OG image. The "Illustration with fictional data" caption under the two mockups is removed.
- **Education:** the rail now runs exactly from the first pin to the last (each row draws its own piece), the logo column has one width so the three texts line up, and the last pin sends out a ring continuously.
- **Hero:** no more circle (the soft circular glow behind the scene went too). The picture now shows separate systems working as one: a management portal and a website send what happens in them into an automation layer, and it reaches a dashboard, a calendar and an inbox, with packets running along the wires. It names only kinds of systems, never a project, and shows no numbers and no "sample data" caption. Text is in `scene` in `home.yaml` (D15).
- **Names:** no company or client names anywhere on the site again, as the ground rules in [content.md](content.md) say (the names that had crept in after the first review are gone). The "Visit the live site" button still shows the domain.
- **Experience:** the consulting role has its real achievements back (the self-updating dashboard, the Drive-to-YouTube automation, the scheduled reports), with time-saved badges that say what they save. The strengths line (detail) stays as its last point.
- **Education:** one path from the university down to the department inside the faculty, with a line that draws itself and a ring on the last step. No "University" or "My department" labels.
- **Bookshop project:** removed the claims about no monthly subscription and the large-type Arabic interface; "daily cash closing" became "daily sales closing".
- **Arabic copy:** Modern Standard Arabic only. The audience is across the Arab world, not Egyptian, so no dialect words (for example "إيميل" became "بريد إلكتروني").

Third pass (2026-11-30), on `rebuild`:
- **Profile photo:** Abdullah's photo is in About, with its background removed and framed in the circle: a tinted disc inside the turning ring, the face slightly enlarged and a gentle zoom on hover (`src/assets/photo/abdullah.webp`, optimized by Astro into four sizes). The cut-out was made locally with OpenCV GrabCut, so a small leftover near the neck is possible; a cleaner cut from a dedicated tool would replace the one file. The original HEIC (with its EXIF data) was moved out of the repo to `D:\Projects\portfolio-originals\`, because anything in `public/` is published.
- **Weekly dashboard mockup** (`WeeklyLive.astro`, data in `src/content/mockups/weekly-dashboard.yaml`, helpers in `src/lib/weekly.ts`): all fictional, with no company, person or real figure from the dashboard Abdullah shared. A script reads three sources one after another, a new week's row lands in the sheet, a signal runs across, and the dashboard moves one week on: the week label ticks, the figures count to their new values with their change against the four-week average, the stacked chart slides one column and the new bar grows from the baseline, and the average line settles. The weeks repeat after 24, so it never ends. The project is now featured (third, before the academy website). The JS added is about 1.3 KB gzipped. On a phone every other week label hides, and the figure icons are dropped so the labels fit.
- **Animation review:** the hero scene, the academy mockup and the new dashboard were checked frame by frame on desktop and a 390 px phone, in both languages and themes. Nothing was broken. What is left to improve belongs to phase 5 (scroll-linked sequences and the shared motion principles), not to patches here.

After the site is done, profiles to update with Abdullah, working through the browser (mouse and keyboard): LinkedIn, Khamsat, Baaeed, Bayt.com, Tanqeeb.com, Abu Work and Mostaql. Use the final site wording and the same rules as the site (no client names, no invented numbers).

Design decisions (2026-11-30), first pass (the palette and the hero circle below are superseded by the revision above):
- **Fonts:** Familjen Grotesk + Noto Kufi Arabic (D13). Noto Kufi is a local, cut-down file in `src/assets/fonts/`.
- **Palette:** was emerald and lemon yellow; replaced by ink blue (D14).
- **Identity idea "signal":** the dot in the logo, the section titles, the timeline nodes and the cursor after the contact title are the same signal. Glass cards carried over from the Veracode reference. Every color is written once with `light-dark()` in `src/styles/global.css`.
- **Motion:** only CSS and SVG, nothing continuous runs off screen, and reduced motion shows one still frame. The hero is a living scene that never stops (`HeroScene.astro`: a system core with tools orbiting it, three modules for what I build, signals running to the core, a tilt that follows the pointer), the headline rises in word by word, and the two mockups loop without stopping (`BookshopLive`, `AcademyLive`, sharing `FlowStage.astro` and `src/scripts/live.ts`; data in `src/content/mockups/`). Sections rise in as they scroll into view, icons draw themselves, and the experience timeline fills as you scroll. The weekly dashboard mockup is done (third pass below).
- **Sections designed:** services (icon tiles and point chips), projects (icon tiles for what was built, tool icons), experience (a timeline without dates, metric badges), about (statement, portrait placeholder with a turning ring, four principles with icons, education with the two logos), contact (a closing banner), footer. Every list is points, tiles or chips.
- **Logos:** the university's shield is drawn in code (`src/assets/logos/alexandria-university.svg`), the department mark is a trace of the supplied image (`sim.svg`). Both are plain SVG files loaded lazily.
- **CV:** the old PDF was deleted from `public/`. A "Download CV" button is built in Contact and About and stays hidden until `cv` in `site.yaml` has files.
- WhatsApp number changed to +201041737390 (`src/content/settings/site.yaml`).
- Measured on a production build: JS about 2.8 KB gzipped, Lighthouse mobile 100/100/100/100 in both languages, LCP 1.0 s (English) and 1.3 s (Arabic), CLS 0 in both.
- Not checked on a real phone, only on a 390 px emulated one. Motion work for phase 5 is in the Phase 5 section below.

Design:
- [x] Agree on an identity direction: palette, type, logo mark, tone. Start from what worked in the Veracode reference and make it Abdullah's own. Replace the temporary font: show 2 or 3 Arabic and Latin pairings on the real hero (avoid the overused Cairo and Tajawal).
- [x] Define design tokens and component styles
- [x] Prototype the hero and one featured project, with its illustrated mockup, for approval before the rest. The aim: calm and clear overall, with a few striking moments.
- [x] Illustrated mockups drawn in code with fictional data: academy platform, warehouse screen receiving orders, weekly dashboard
- [x] Tool icons on project cards. The interactive tools strip was removed on 2026-12-09 (see Phase 5 below).
- [x] Every list designed as points or cards, never a plain paragraph (experience, education, projects)
- [x] Design each section with the real content
- [x] Review on mobile and desktop, in both languages and both themes (desktop, a 390 px emulated phone, and Abdullah's own review on 2026-11-30)

**Exit:** met on 2026-11-30. Abdullah reviewed the design and approved it.

## Phase 5 — Motion ✅

- [x] Write the motion principles: which moments animate, timing, easing ([motion.md](motion.md); Abdullah agreed the moments and CSS first on 2026-11-30)
- [x] Projects fold on a phone: tap-to-open cards with a clear "tap" button, plus easing tokens in `global.css` (2026-11-30, CSS only, see [motion.md](motion.md))
- [x] Section title rule drawn by the scroll, and the Contact closing moment (2026-11-30, CSS only)
- [x] Hero to Services hand-off: a thread drawn by the scroll into the first title's dot (2026-11-30, CSS only). All four proposed moments are built and GSAP was not needed, so no new dependency
- [x] Reduced-motion fallbacks (one still frame, nothing broken) and a performance check on Abdullah's real phone (2026-11-30: smooth)

**Exit:** met on 2026-11-30. Animations are smooth on a real phone, and the only JavaScript added in this phase is the small script that folds the projects on a phone.

After launch review (2026-12-09), on `add-cv`:
- [x] English CV (`public/CV_Abdullah_Zaghloul_EN.pdf`), linked from About and Contact on both language pages. The button opens it in a new tab; the Arabic page labels it "(بالإنجليزية)". The Arabic CV is still to do.
- [x] Each project card now reads content first (title, problem, result, what was built, stack, link) and the animated mockup comes last.
- [x] The tools strip above the projects (pick a tool, the projects built with it light up) is removed, with its copy keys and styles. The tool icons on each card stay.

## Redesign v2 ✅

On branch `redesign-v2`, started 2026-12-24 at Abdullah's request: a stronger design, motion, color and user experience. The wording is unchanged except for one new label (`nav.whatsapp`), and the fonts are the ones Abdullah chose (D13).

- [x] New palette (D16) and "the route" as the idea of the whole page (D17), including the logo, favicon and share image
- [x] Every section rebuilt: service pictures, projects with problem to result and a full-width stage, experience with the role kept in view, the photo on cobalt, a closing section the route runs into
- [x] A WhatsApp button always within reach: in the header on a wide screen, floating on a phone and tablet, hidden while another one is on screen
- [x] A full-screen phone menu, and a theme switch that opens from its button
- [x] Checked in both languages and themes, from 320 to 1920 px, with reduced motion and without JavaScript. Lighthouse mobile: Arabic 96, English 100 in Performance; 100 in Best Practices and SEO; CLS 0. Contrast is checked with axe in both languages and both themes, with motion at rest, because Lighthouse can catch a mockup message halfway through fading in
- [x] Reviewed and approved by Abdullah (2026-12-24)
- [x] The CV button opens a page of the site (`/cv/`, `CvPage.astro`) instead of the PDF, which some browsers download. The placeholder testimonial is gone
- [x] Merged into `main` (2026-12-24)
- [x] Checked by Abdullah on his real phone (2026-12-24)

## Phase 6 — Launch on Cloudflare

Do this when Abdullah buys a domain. GitHub Pages stays until then (2026-11-30). Use a personal Cloudflare account, not a client's, and make the repo private after the move.

- [ ] Buy a domain
- [ ] Deploy with Cloudflare Workers Static Assets, connected to the GitHub repo
- [ ] Change `site`/`base` in `astro.config`, and redirect the old GitHub Pages URL
- [ ] Cookie-less analytics (Cloudflare Web Analytics)

## Later ideas

- Case-study page for each major project
- Blog or notes section
- Arabic and English CVs generated from the same content
