# Motion principles

Status: **draft for Abdullah's agreement** (2026-11-30). It writes down what the site already does and proposes what phase 5 adds. Nothing here changes the code yet.

The aim, from [brief.md](brief.md): a few memorable, orchestrated moments, not effects on everything.

## 1. Rules that always hold

1. **Content comes first.** Without JavaScript, or with reduced motion, every word and picture is visible and in its final state. Scripts only switch the effects on (the `js-reveal` class in `Section.astro` is the pattern).
2. **Reduced motion shows one still frame.** The global rule in `global.css` shortens every animation to one frame in its end state. Any new animation must look right in that frame, and scroll-linked effects must not run at all (the route is simply there, finished).
3. **Only `transform` and `opacity`** move on screen (plus SVG stroke offsets and `box-shadow` for the ring pulses). Never animate width, height, top or left.
4. **Nothing runs off screen.** Looping scenes pause when they leave the viewport (`live.ts`, `HeroScene.astro`).
5. **Motion means something.** The signal idea ([D14](decisions.md)): a ring or a packet means "something is live or just arrived". Do not use it as decoration on static things.
6. **Logical directions.** In Arabic, slides and fills start from the right. Use logical properties and the `dir` of the page, never a fixed left or right.
7. **Budget.** Total JavaScript on the home page stays under 50 KB gzipped (today about 5 KB). A library is added only with its reason in decisions.md ([D8](decisions.md)).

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

Rewritten on 2026-12-24 for the `redesign-v2` branch (D17). The route is the one big moment; everything else stays quiet.

1. **Opening.** The headline rises word by word while the Z draws itself and each system pops up as the line reaches it. Then a packet leaves every 4 s and each system answers as it passes.
2. **The route.** The scroll draws one line from the hero to the WhatsApp button. It sweeps across between sections and lights each station it reaches. At the end it fills the button (`Route.astro`, `Contact.astro`).
3. **Service pictures.** A small loop for each service (`ServiceScene.astro`): pages of a portal, a dashboard refreshing, a website changing language.
4. **Three live mockups** (bookshop, academy, weekly dashboard): loops that start when visible, on a cobalt stage.
5. **Photo and education.** The Z draws behind the photo, and the education line runs from the university to the department.
6. **Theme switch.** The new theme opens as a circle from the button (View Transitions; without support it simply switches).

Projects still fold on a phone. `data-reveal` is kept for a few items only, and loops marked `data-loop` stop off screen.

Not planned: smooth-scroll libraries (D3), parallax on photos, page transitions between languages, cursor followers, animated counters outside the dashboard mockup.

## 4. GSAP or CSS?

D3 accepted GSAP, but the site reaches its current motion with CSS alone and 2.8 KB of script. Scroll-driven CSS (`animation-timeline`) already works in Chrome, Edge and Safari 26, but not in all Firefox versions; there the effect falls back to the final state, which rule 1 already allows.

Recommendation: **build proposals 1 to 4 in CSS first** (done, no GSAP was needed), and add GSAP (core plus ScrollTrigger, roughly 30 KB gzipped, loaded only on the home page after first paint) only if one sequence cannot be done without it, for example a pinned, multi-step hand-off that has to work in every browser. If that happens, record it in decisions.md before installing.

## 5. How a motion task is finished

- Checked on desktop and a 390 px emulated phone, in both languages and both themes.
- Reduced motion checked (one still frame, nothing broken).
- Lighthouse mobile still 95+ in every category, CLS under 0.05, JS budget measured and written in the roadmap.
- Tested on a real mid-range phone before phase 5 exits.
