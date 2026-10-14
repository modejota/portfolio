# Portfolio

Personal portfolio built with **Astro 7 + React 19**. Bilingual (English at `/`, Spanish at `/es/`), light mode only.
Icons come from [`react-icons`](https://react-icons.github.io/react-icons): brand logos from Simple Icons (`si`) and Font Awesome (`fa6`), interface icons from Lucide (`lu`).
They are rendered to static SVG at build time, so the only JavaScript shipped is the tech-stack filter.

## Commands

| Command        | Action                                     |
| :------------- | :----------------------------------------- |
| `pnpm install` | Install dependencies                       |
| `pnpm dev`     | Dev server at `localhost:4321`             |
| `pnpm build`   | Build the static site to `./dist/`         |
| `pnpm preview` | Preview the build locally                  |
| `pnpm cf:preview` | Build and serve it with Cloudflare's local runtime (headers, redirects, 404) |
| `pnpm deploy`  | Build and deploy to Cloudflare             |

## Deploying to Cloudflare

The site is fully static, so it's served as **Workers static assets**: no adapter or server code.
Config lives in `wrangler.jsonc`; headers and redirects in `public/_headers` and `public/_redirects`.

**Option A — from your machine**

1. `pnpm install` (also updates `pnpm-lock.yaml` — commit it).
2. `pnpm wrangler login` (once).
3. `pnpm deploy`. The site goes live at `https://portfolio.<your-subdomain>.workers.dev`.

**Option B — automatic deploys from Git (recommended)**

1. Push the repo to GitHub/GitLab, including the updated `pnpm-lock.yaml`.
2. Cloudflare dashboard → *Workers & Pages* → *Create* → *Import a repository*.
3. Build command: `pnpm build` · Deploy command: `pnpm wrangler deploy`. Node 22 is picked up from `.node-version`.

Every push to the main branch then redeploys.

**Custom domain:** in the Worker's *Settings → Domains & Routes*, add your domain, then set the same URL as `site` in `astro.config.mjs` so canonical and hreflang links point to it.

## Replacing the placeholders

Everything in `[brackets]` is a placeholder.

| What                                   | Where                                   |
| :------------------------------------- | :-------------------------------------- |
| Email, LinkedIn, GitHub                | `src/data/profile.ts`                   |
| All page content (English)             | `src/data/content/en.ts`                |
| All page content (Spanish)             | `src/data/content/es.ts`                |
| Interface labels, headings, buttons    | `src/i18n/ui.ts`                        |
| Final domain (canonical / hreflang)    | `site` in `astro.config.mjs`            |

- **Photo:** put it in `public/` (e.g. `public/me.jpg`) and set `person.photo: '/me.jpg'` in both content files.
- **CV:** put the PDFs in `public/` and set `person.cvUrl` (e.g. `/cv-en.pdf` and `/cv-es.pdf`).
- **Company logo / project screenshots:** add them to `public/` and set `experience.logo` / `projects[].image`.
- **Remove a section:** empty its array (e.g. `recommendations: []` or `openSource: []`) and it disappears.

## Technologies and badges

Badges are keyed by name (`'typescript'`, `'kubernetes'`…). The full list, with logo and brand colour, is in
`src/data/tech.ts`. To add one, find the icon on <https://react-icons.github.io/react-icons>, import it and add an entry.

Note: Simple Icons doesn't include LinkedIn or AWS (removed at the companies' request), so those two use Font Awesome.

## Structure

```text
src/
├── components/
│   ├── react/            React components (TechBadge, StackExplorer island)
│   ├── PortfolioPage.astro   Assembles every section for a language
│   └── *.astro           One component per section
├── data/
│   ├── content/en.ts, es.ts  Your content, per language
│   ├── profile.ts        Language-independent contact details
│   ├── tech.ts           Technology → logo / colour registry
│   └── types.ts
├── i18n/                 Languages, routing helpers and interface strings
├── layouts/BaseLayout.astro  <head>, SEO, hreflang, JSON-LD
├── pages/index.astro, pages/es/index.astro
└── styles/global.css     Design tokens and styles
```
