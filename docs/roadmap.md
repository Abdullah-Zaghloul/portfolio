# Roadmap

Work goes in this order: content first, then the technical rebuild, then identity and visual polish. Each phase ends with its exit criteria met and this file updated.

**Current phase: 4 — Identity and design.** Updated 2026-11-30.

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
- [ ] Rewrite the CV in English and Arabic from the final wording (with the expected graduation year, 2027)
- [ ] Bookshop system: confirm it has been delivered, and whether a result line can say it's in use

- [ ] Profile photo for About
- [ ] Founder's testimonial text for project 1 (remove `placeholder: true`)
- [ ] Portal screenshots, redrawn as a mockup with fictional data

## Phase 4 — Identity and design

Content revision before design (2026-11-30), from Abdullah's notes on the live site:
- [x] Remove the GitHub link and the footer's source link; external links open in a new tab; email opens Gmail with no address shown
- [x] Availability on; expected graduation year (2027) in About
- [x] Rewrite About and "How I work" around Abdullah and real project facts; drop internal details from every project
- [x] Experience without dates, as achievements with metric badges; the consulting role ended on 2026-11-30
- [x] Academy project rewritten as the full operations platform; bookshop order system added as a featured project
- [x] All site copy moved into YAML (`src/content/copy/copy.yaml`, D12); the tab title is the name and the role

Design:
- [ ] Agree on an identity direction: palette, type, logo mark, tone. Start from what worked in the Veracode reference and make it Abdullah's own. Replace the temporary font: show 2 or 3 Arabic and Latin pairings on the real hero (avoid the overused Cairo and Tajawal).
- [ ] Define design tokens and component styles
- [ ] Prototype the hero and one featured project, with its illustrated mockup, for approval before the rest. The aim: calm and clear overall, with a few striking moments.
- [ ] Illustrated mockups drawn in code with fictional data: academy platform, warehouse screen receiving orders, weekly dashboard
- [ ] Tool icons on project cards, and the interactive tools strip ([content.md](content.md#4-services-srccontentservices))
- [ ] Every list designed as points or cards, never a plain paragraph (experience, education, projects)
- [ ] Design each section with the real content
- [ ] Review on mobile and desktop, in both languages and both themes

**Exit:** the user approves the design.

## Phase 5 — Motion

- [ ] Write the motion principles: which moments animate, timing, easing
- [ ] Build the hero moment and the scroll-linked sequences with GSAP
- [ ] Add reduced-motion fallbacks and test performance on a mid-range phone

**Exit:** animations feel smooth at 60 fps on mobile and the JS budget still holds.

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
