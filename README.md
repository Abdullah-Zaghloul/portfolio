# Abdullah Zaghloul — Portfolio

Bilingual (Arabic and English) portfolio, built with [Astro](https://astro.build) and Tailwind CSS v4. Arabic is served at `/` and English at `/en/`.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321/portfolio/
npm run build     # type-checks, then builds to dist/
npm run preview   # serves the built site
```

## Edit the content

Content is separate from layout, so changing text never means touching a component.

| What | Where |
|------|-------|
| Availability (`available: true` or `false`), contact links, CV files | `src/content/settings/site.yaml` |
| Headline, About, "How I work", education and graduation year | `src/content/home/home.yaml` |
| Services | `src/content/services/*.yaml` |
| Projects | `src/content/projects/*.yaml` |
| Experience | `src/content/experience/*.yaml` |
| Browser tab title, navigation, buttons, section titles, footer | `src/content/copy/copy.yaml` |

All the text on the site is in `src/content/`, one YAML file per item. Every text field has an `ar` and an `en` value. The schemas in `src/content.config.ts` check each file at build time, so a missing translation or a typo in a field name fails the build instead of shipping.

To add a new line of site copy, add its key to `src/i18n/keys.ts` and its text to `copy.yaml`.

The CV button opens a page of the site (`/cv/`) that shows the PDF as images, because some browsers download a PDF instead of opening it. After replacing the PDF in `public/`, run `python scripts/cv-pages.py`.

## Deploy

Pushing to `main` builds and deploys to GitHub Pages with GitHub Actions (`.github/workflows/deploy.yml`). The repo's Pages source must be set to **GitHub Actions**. `dist/` is not committed.

The only host-specific settings are `site` and `base` in `astro.config.mjs`.

## Docs

Plans and decisions live in [`docs/`](docs): start with [`docs/roadmap.md`](docs/roadmap.md).
