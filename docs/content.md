# Content

This file holds the rules and decisions behind what the site says. The text itself lives in `src/content/` (see the README), so each fact is written once. Edit the wording there, not here.

Rules for content:
- Every fact, number and claim must come from Abdullah. No invented metrics, clients or testimonials.
- Write English and Arabic together. Arabic is written natively, not machine-translated from English, in clear Modern Standard Arabic unless decided otherwise.
- Plain language for the reader: say what was built, for whom, and what it changed. Describe the impact, not the steps.
- **Write for a client or an employer, not for a developer.** Leave out internal details that don't help the reader: how many roles a system has, how permissions are enforced, backups, test suites, earlier versions or the tools a first draft was built on. Show the outcome and what the system does for the business. (Abdullah, 2026-11-30)
- **Concrete over general.** No lines that read like generic website copy. Each claim points to something real that happened in a project.

All text is a working draft. Abdullah reviews the final wording on the built site in one session before launch ([roadmap.md](roadmap.md#before-launch-real-assets)), not section by section.

---

## 0. Ground rules from Abdullah

- **No client names.** Don't name the consulting firm, its founder, the academy or the bookshop anywhere on the site. Describe them generically. A link to a live project is fine, so a visitor can open it. This repo is public, so the names stay out of these docs too.
- **Modern Standard Arabic only, nothing Egyptian.** The audience is across the Arab world, not Egyptian: no dialect words, and no colloquial terms for things (say "بريد إلكتروني", not "إيميل"). (2026-11-30)
- **Keep the hero general.** It never mentions a project, a client's tools or a number; it shows kinds of systems. Project details belong in the projects. Avoid claims that read as digs at other products (such as "no monthly subscription") and small interface details that mean little to a client (such as large type). (2026-11-30)
- **Don't mention AI** as part of how the work is done.
- **Education only in About.** The university, the department and the graduation year (2027, shown as "Class of 2027") appear in the About section and on the CV, nowhere else. The city is not stated. (The year was added on 2026-11-30.)
- **No dates on experience or projects.** This is a portfolio, not a CV: durations don't help the reader. (2026-11-30)
- **No GitHub link.** The client work is private and the public GitHub account holds only old coursework. The footer's "source code" link is gone too. The link can come back from one line in `site.yaml`. (2026-11-30)
- **Removed from the old site:** AI voiceover, YouTube scriptwriting and the @dravexa0 channel, sports-facilities management, and the four old projects.
- **Content operations is not a service.** It stays only as the title of a role in the experience section.
- **Availability is a setting** in `src/content/settings/site.yaml`. Available since 2026-11-30.

## 1. Positioning

**Audience, in order:**
1. Clients who need a system for their work: business owners and organizations of any kind, such as an academy or a clinic. Mostly in the Gulf. Egypt is not a target market.
2. Companies hiring, who may offer a remote role. The site must read as professional to them too.

The main call to action is WhatsApp. Headline and subline: `src/content/home/home.yaml`.

## 2. About (`home.yaml`)

- **About text is about Abdullah**, not about a past job. The first draft described the content-operations role; it was replaced on 2026-11-30.
- **"How I work" is four facts from real projects**, not promises: a working system in about four weeks, regular updates after launch, connected to Google tools, and a dashboard that still runs after he left.
- **Photo:** one professional photo in About, not the hero. Deferred until before launch; the build uses a monogram placeholder and the layout must work without a photo.
- **Languages spoken:** not stated. **No "Now" line.**

## 3. Experience (`src/content/experience/`)

Each role has a one-line summary and a list of achievements in the past tense, starting with a verb. A point can carry a metric that shows as a badge.

- **Content Operations & Growth Specialist, professional consulting firm (remote).** Ended on 2026-11-30. The title stays in English on both versions; not "Lead" or "Manager". The systems built there still run.
- **Systems Developer, online Quran academy (project-based).** Ongoing. Covers the platform and the public website.

## 4. Services (`src/content/services/`)

In this order: management systems and portals; dashboards, reporting and automation; websites for organizations.

- **Tools:** a logo marquee was considered and rejected as generic. Instead: real icons on each project card. (An interactive tools strip, where picking a tool highlighted the projects built with it, was built and then removed on 2026-12-09: it added clutter and no value.)

## 5. Projects (`src/content/projects/`)

For each project: a one-line summary, the problem, what was built (as short points), the result, the stack, a link if public, and one visual.

1. **Operations platform for an online Quran academy** ⭐ featured. It grew from a management portal into the platform the academy runs on: team dashboards, enrollment and assessment, sessions, plans, homework, exams, payments, a parent and student portal, and Google Meet, Calendar and email automation. Repo: `qalaid-portal`. Testimonial from the founder goes here.
2. **Sales and order system for a bookshop and its warehouse** ⭐ featured. Installed on Windows on the shop's computers; a sale shows up on the warehouse screen in real time; stock, returns, daily closing and profit reports; no subscriptions, remote updates. Finished, not yet delivered (2026-11-30). Repo: `elsafa-orders`.
3. **Public website for the same academy.** Link: https://qalaidacademy.com (the link is allowed; the name still isn't written in the copy). Linked to project 1.
4. **Self-updating weekly performance dashboard.** Still running.
5. **Automatic Drive-to-YouTube upload.**

**Visuals:** illustrated mockups drawn in code with fictional data (the platform dashboard, the warehouse screen receiving orders live, the weekly dashboard). No real screenshots or real data.

## 6. Proof

- **Real figures:** about an hour saved on every weekly report and every video upload; the academy platform in use about four weeks after the first requirements meeting. No other numbers exist yet; don't add any.
- **Testimonials belong to projects,** credited by role. The founder's quote for project 1 is deferred until before launch. Until the real quote arrives nothing is shown and no placeholder text is written (Abdullah, 2026-12-24).
- **Certificates:** none listed.

## 7. Contact and links

- WhatsApp: the main call to action.
- Email: shown as "Email me" (no address on the page); opens a Gmail compose window in a new tab.
- LinkedIn: opens in a new tab.
- GitHub: not shown (section 0).
- Values in `src/content/settings/site.yaml`.

## 8. CV

- **Employer names are allowed in the CV** (Abdullah, 2026-12-24). The rule in section 0 still holds for the site's own text.
- **The button opens `/cv/`**, a page that shows the CV, with a download button on it.
- **Where it goes:** a "Download CV" button next to the WhatsApp button in Contact, and a quiet link under the education block in About. Both are built and hidden until `cv` in `site.yaml` has files. Not in the hero or the header: the hero's one action is WhatsApp, for clients. One PDF per language, chosen by the page's language.
- The old `public/CV_Abdullah_Zaghloul.pdf` was deleted on 2026-11-30 (it was out of date and still reachable by its URL). Write the new CV in English and Arabic in the pre-launch session, after the final wording review. Education and the graduation year stay on the CV.

## 9. Site copy

Navigation, buttons, section titles, labels and the browser tab title live in `src/content/copy/copy.yaml`. The tab title is the name and the role: "عبدالله زغلول | مطوّر أنظمة" / "Abdullah Zaghloul | Systems Developer" (2026-11-30).
