# Motion principles

Status: **draft for Abdullah's agreement** (2026-11-30). It writes down what the site already does and proposes what phase 5 adds. Nothing here changes the code yet.

The aim, from [brief.md](brief.md): a few memorable, orchestrated moments, not effects on everything.

## 1. Rules that always hold

1. **Content comes first.** Without JavaScript, or with reduced motion, every word and picture is visible and in its final state. Scripts only switch the effects on (the `js-reveal` class in `Section.astro` is the pattern).
2. **Reduced motion shows one still frame.** The global rule in `global.css` shortens every animation to one frame in its end state. Any new animation must look right in that frame, and scroll-linked effects must not run at all.
3. **Only `transform` and `opacity`** move on screen (plus SVG stroke offsets and `box-shadow` for the ring pulses). Never animate width, height, top or left.
4. **Nothing runs off screen.** Looping scenes pause when they leave the viewport (`live.ts`, `HeroScene.astro`).
5. **Motion means something.** The signal idea ([D14](decisions.md)): a ring or a packet means "something is live or just arrived". Do not use it as decoration on static things.
6. **Logical directions.** In Arabic, slides and fills start from the right. Use logical properties and the `dir` of the page, never a fixed left or right.
7. **Budget.** Total JavaScript on the home page stays under 50 KB gzipped (today about 2.8 KB). A library is added only with its reason in decisions.md ([D8](decisions.md)).

## 2. Timing and easing (what the code already uses)

| Use | Duration | Easing |
|---|---|---|
| Hover and press feedback | 200 to 350 ms | `cubic-bezier(0.2, 0.8, 0.2, 1)` |
| Reveal on scroll, headline words | 800 to 900 ms, 90 ms stagger | `cubic-bezier(0.2, 0.8, 0.2, 1)` |
| Icons drawing themselves | 1.1 s, after their card appears | `cubic-bezier(0.4, 0, 0.2, 1)` |
| Packets moving along wires | 0.8 s | `cubic-bezier(0.5, 0, 0.3, 1)` |
| Ring pulses | 1.4 to 2.6 s, played twice or looped | `ease-out` |
| Ambient drift (glows) | 14 to 18 s, alternate | `ease-in-out` |

The two curves are tokens in `global.css` (`--ease-out`, `--ease-travel`), so a curve is no longer typed in nine files. (Two JavaScript animations, in `live.ts` and `WeeklyLive.astro`, still hold the same curve as a string, because the Web Animations API cannot read a CSS variable.)

Stagger is always 90 ms per item, and no group staggers longer than about 0.7 s in total.

## 3. The moments

Existing, kept as they are:

- **Opening:** the logo draws its route and the ring goes out; the headline rises word by word; the hero scene starts its loop.
- **Hero scene:** one 9 s loop of systems working as one, with a small pointer tilt on devices that hover.
- **Three live mockups** (bookshop, academy, weekly dashboard): loops that start when visible.
- **Section arrival:** the title dot sends a ring, the content rises, icons draw.
- **Experience and education:** the line fills as you scroll (CSS `animation-timeline: view()`), nodes ring.

Proposed for phase 5 (agreed by Abdullah on 2026-11-30; all four are built):

1. **Hero to services hand-off (built 2026-11-30, simplified).** A thread of signal comes down out of the hero's empty space and is drawn by the scroll into the dot of the first section title, which then rings as it arrives (`thread` prop of `Section.astro`, used by Services). It is anchored to the dot, so it lands exactly in both languages and every width. The first idea, the scene's own packets continuing down, was dropped: the scene sits in the end column on desktop and above the text on phones, so there is no single place for the packets to land. Browsers without scroll-driven animation, and reduced motion, show the finished thread.
2. **Projects fold on a phone (built 2026-11-30).** Each project is a compact head (title, summary and a filled "Tap to explore the project" button whose ring breathes and arrow nudges). Tapping opens it with a rise, brings it to the top of the screen, and closes the others, so its mockup is in full view and starts its loop. The first project starts open. From the tablet size up, and without JavaScript, everything is shown as before. Implemented with plain CSS and a small script in `ProjectCard.astro`.
3. **Section title scrub (built 2026-11-30).** The rule after each section title is drawn by the scroll as the title comes up the screen (`animation-timeline: view()`, from the start side in both directions). Browsers without scroll-driven animation, and reduced motion, show the full line.
4. **Contact close (built 2026-11-30).** The banner's lights and cursor now run only once the banner has been reached (they used to run from page load), and the WhatsApp button sends out the signal ring twice on arrival.

Not planned: smooth-scroll libraries (D3), parallax on photos, page transitions between languages, cursor followers, animated counters outside the dashboard mockup.

## 4. GSAP or CSS?

D3 accepted GSAP, but the site reaches its current motion with CSS alone and 2.8 KB of script. Scroll-driven CSS (`animation-timeline`) already works in Chrome, Edge and Safari 26, but not in all Firefox versions; there the effect falls back to the final state, which rule 1 already allows.

Recommendation: **build proposals 1 to 4 in CSS first** (done, no GSAP was needed), and add GSAP (core plus ScrollTrigger, roughly 30 KB gzipped, loaded only on the home page after first paint) only if one sequence cannot be done without it, for example a pinned, multi-step hand-off that has to work in every browser. If that happens, record it in decisions.md before installing.

## 5. How a motion task is finished

- Checked on desktop and a 390 px emulated phone, in both languages and both themes.
- Reduced motion checked (one still frame, nothing broken).
- Lighthouse mobile still 95+ in every category, CLS under 0.05, JS budget measured and written in the roadmap.
- Tested on a real mid-range phone before phase 5 exits.
