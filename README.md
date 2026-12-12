# Luci's Story

The source for [luci story](https://lucisstory.com), a free, bilingual online literary project centered on **Luci's Quest for Reality**.

The work is a four-part contemporary psychological novel with coming-of-age, philosophical, and fantastical elements. It follows Luci in her search for belonging, identity, love, and the meaning of reality. The website presents the complete story in English and German, together with project background, character and location information, and notes on the English translation.

## Features

- English and German routes under `/en/` and `/de/`
- Browser-language redirect on the landing page
- Story content stored as structured JSON
- Responsive layouts, themes, fonts, navigation, and reading controls
- Character and location addenda
- In-page word counts and source-file links
- Sitemap generation and HTML compression
- Automated deployment to GitHub Pages

## Technology

- [Astro](https://docs.astro.build/) 7
- TypeScript
- Vanilla JavaScript and CSS
- `@astrojs/sitemap`
- GitHub Actions
- GitHub Pages

## Local development

Requires Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

The development server runs at `http://localhost:4321`.

## Commands

| Command | Action |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run astro ...` | Run Astro CLI commands |

## Project structure

```text
.
├── public/
│   └── assets/
│       ├── fonts/
│       └── images/
├── src/
│   ├── components/
│   │   └── schemes/
│   ├── content/
│   ├── layouts/
│   ├── pages/
│   │   ├── en/
│   │   └── de/
│   ├── scripts/
│   └── styles/
├── astro.config.mjs
└── package.json
```

Astro routes are generated from `src/pages/`. Story and page text are maintained in the language-specific JSON files in `src/content/`.

## Editing content

Most prose lives in JSON files rather than directly in Astro page components. Each supported page generally has:

- `*-en.json` for English text
- `*-de.json` for German text
- `*-meta.json` for shared metadata

Page components connect this content to layouts, navigation, and word-count helpers. Static artwork and fonts are stored in `public/assets/`.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the Astro site and deploys it to GitHub Pages. Manual deployments can also be started from the Actions tab.

The production domain is configured in `astro.config.mjs` and currently maps to `https://lucisstory.com`.

## Usage and rights

The story text is protected by copyright and must not be copied in full or in substantial part or redistributed elsewhere. Short, clearly identified quotations within customary bounds are unaffected.

The project's universe, lore, and characters may be used as the basis for distinct creative projects. Commercial use requires prior agreement. Additional details are available on the [Usage Rights](https://lucisstory.com/en/about/usageRights/) page.
