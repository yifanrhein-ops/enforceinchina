# AGENTS.md — Carrington (`@lexington/carrington`)

**Carrington** is a multi-page Astro theme for a **law firm / professional services** site: practice areas, case results, attorneys, careers, blog, press releases, and legal/info pages (terms, privacy), plus contact, FAQ, offices, and a small **design system** under `/system/*`. Primary use case is **marketing and credibility** for a legal practice, not a SaaS product shell.

## Tech stack

| Area | In this repo |
|------|----------------|
| Framework | [Astro](https://astro.build/) **^6.0.0** (`devDependencies`) |
| Styling | **Tailwind CSS** **^4.1.16** via **`@tailwindcss/vite`** in `astro.config.mjs`; plugins in `src/styles/global.css`: `@tailwindcss/typography`, `@tailwindcss/forms`, `tailwind-scrollbar-hide` |
| SEO | **`@lexingtonthemes/seo`** (`AstroSeo` in `src/components/fundations/head/Seo.astro`) |
| RSS | **`@astrojs/rss`** — `src/pages/rss.xml.js` |
| Sitemap | **`@astrojs/sitemap`** — integration in `astro.config.mjs` |
| Content | **Content Layer** — `src/content.config.ts`, **`astro:content`** + `glob` loaders, **`z`** schemas from **`astro/zod`** |
| MDX | **Not present** in `package.json` |
| Aliases | `@/*` → `src/*` (`tsconfig.json`) |

## Folder map

| Path | Role |
|------|------|
| `src/pages/` | File-based routes; dynamic routes use `[...slug].astro` or `[tag].astro` |
| `src/layouts/` | `BaseLayout.astro`, plus `BlogLayout`, `TeamLayout`, `PracticeLayout`, `CareerLayout`, `CasesLayout`, `PressLayout`, `LegalPagesLayout` |
| `src/components/` | `global/` (Navigation, Footer, Search, Cta), `landing/`, `blog/`, `team/`, `practices/`, `press/`, `testimonials/`, `assets/`, **`fundations/`** (elements, containers, head, icons, scripts) |
| `src/content/` | Markdown per collection (`posts`, `team`, `practice`, `infopages`, `careers`, `cases`, `pressReleases`) |
| `src/styles/` | `global.css` — Tailwind import, `@theme` tokens (fonts, accent/secondary/base colors) |
| `src/images/` | Blog, team, practice, cases imagery; `src/images/mediaLogos/` SVGs |
| `public/` | Large static assets (e.g. `bgvideo.mp4`, `bgvideo2.mp4` referenced from the hero); `Favicons.astro` expects root icons (`/favicon.ico`, `/icon.svg`, etc.) — add those here if missing |

## Content collections

All collections use the **`glob`** loader: slugs are **entry `id`s** (typically the filename without `.md`). Fields below are **required** unless marked optional.

### `posts` — `src/content/posts/`

- **Required:** `title`, `pubDate`, `description`, `image.url` (`image()`), `image.alt`, `tags` (string array)
- **Template:** copy from `src/content/posts/1.md`

### `team` — `src/content/team/`

- **Required:** `name`, `image.url`, `image.alt`
- **Optional:** `title`, `bio`, `experience`, `education`, `barAdmissions`, `specialties`, `contact`, `socials`
- **Template:** `src/content/team/sarah-chen.md`

### `practice` — `src/content/practice/`

- **Required:** `title`
- **Optional:** `summary`, `description`, `image`, `icon`
- **Template:** `src/content/practice/litigation.md`

### `infopages` — `src/content/infopages/`

- **Required:** `page` (string label), `pubDate`
- **Images:** none in schema
- **Template:** `src/content/infopages/terms.md` (also `privacy.md`)

### `careers` — `src/content/careers/`

- **Required:** `title`, `location`, `postedDate`
- **Optional:** `type` (`Full-time` \| `Part-time` \| `Contract` \| `Internship`), `remote`, `salary`, `description`, `responsibilities`, `requirements`, `benefits`, `applyUrl`, `applyEmail`, `tags`
- **Template:** `src/content/careers/associate-attorney-mna.md`

### `cases` — `src/content/cases/`

- **Required:** `title`, `pubDate`
- **Optional:** `summary`, `category`, `practice`, `attorneys`, `client`, `jurisdiction`, `value`, `result`, `image`, `tags`, `testimonial`
- **Template:** `src/content/cases/acme-acquires-beta.md`

### `pressReleases` — `src/content/pressReleases/`

- **Required:** `title`, `pubDate`, `category`, `excerpt`
- **Optional:** `tags`
- **Images:** none in schema
- **Template:** `src/content/pressReleases/chicago-office-opening.md`

**Image URLs:** Use paths resolvable by Astro’s asset pipeline, e.g. `image.url: "/src/images/blog/1.png"` (see existing posts/team/practice entries).

## Routing (content → URL)

| Content | URL pattern | Page(s) |
|---------|-------------|---------|
| `posts` | `/blog/posts/[slug]` | `src/pages/blog/posts/[...slug].astro` |
| Blog index / tags | `/blog`, `/blog/tags`, `/blog/tags/[tag]` | `blog/index.astro`, `blog/tags/*` |
| `team` | `/team`, `/team/[slug]` | `team/index.astro`, `team/[...slug].astro` |
| `practice` | `/practice-areas`, `/practice-areas/[slug]` | `practice-areas/*` |
| `careers` | `/careers`, `/careers/[slug]` | `careers/*` |
| `cases` | `/cases`, `/cases/[slug]` | `cases/*` |
| `pressReleases` | `/press-releases`, `/press-releases/[slug]` | `press-releases/*` (cards use `/press-releases/${id}`) |
| `infopages` | `/infopages/[slug]` | `infopages/[...slug].astro` (e.g. `/infopages/terms`, `/infopages/privacy`) |
| RSS | `/rss.xml` | `src/pages/rss.xml.js` (uses a glob under `src/pages/blog/`; no `.md` blog files live there today — adjust if the feed should use `posts`) |
| Design system | `/system/*` | `src/pages/system/*.astro` |

**Changelog** as a content collection: **not present in this repo.**

Other notable static routes include `/contact`, `/faq`, `/offices`, `/newsletter`, `/free-consultation`, `/testimonials`, `/press-and-media`, and `/awwards-and-recognitions` (filename spelling as in repo).

## Customization

- **Site URL:** `site` in `astro.config.mjs` (currently `https://yourdomain.com`). Align canonical/OG placeholders in `src/components/fundations/head/Seo.astro` with your domain.
- **Brand colors & typography:** `src/styles/global.css` — `@theme` (`--font-display`, `--font-sans`, `--color-accent-*`, `--color-secondary-*`, `--color-base-*`).
- **Navigation / footer:** `src/components/global/Navigation.astro`, `src/components/global/Footer.astro` (hard-coded links + `getCollection` for mega menu).
- **Document shell:** `src/layouts/BaseLayout.astro` imports global CSS, `BaseHead`, Navigation, Footer; optional props `hideNavigation`, `hideFooter`, `navTransparent`.
- **Head:** `src/components/fundations/head/BaseHead.astro` composes `Seo`, `Meta`, `Fonts`, `Favicons`, `FuseJS`.

## Commands

From `README.md` (project root):

| Command | Action |
|---------|--------|
| `npm install` | Install dependencies |
| `npm run dev` | Dev server |
| `npm run build` | Production build → `./dist/` |
| `npm run preview` | Preview production build |
| `npm run astro ...` | Astro CLI |

## Guardrails

- Keep the folder name **`fundations`** as-is (project convention under `src/components/fundations/`).
- Do **not** expand Zod schemas in `src/content.config.ts` without updating every layout/page that reads `entry.data`.
- Prefer small, pattern-matching edits over sweeping refactors.
- Do **not** claim dependencies that are not listed in `package.json`.

## Lexington Themes (publisher)

- **Theme specs:** [Carrington](https://lexingtonthemes.com/templates/carrington)  
- **Documentation:** [Lexington documentation](https://lexingtonthemes.com/documentation)  
- **Changelog (theme):** [Carrington changelog](https://lexingtonthemes.com/changelog/carrington)  
- **Support:** [Lexington support](https://lexingtonthemes.com/legal/support/)  
- **Bundle / store:** [lexingtonthemes.com](https://lexingtonthemes.com)
