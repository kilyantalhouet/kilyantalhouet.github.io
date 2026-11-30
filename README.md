# Kilyan Emre Talhouet — Portfolio

Source code for my engineering, research and robotics portfolio at
**[kilyantalhouet.github.io](https://kilyantalhouet.github.io)**.

It is a static site built with [Astro](https://docs.astro.build) and deployed to GitHub Pages.
All content lives in Markdown and YAML files, so updating the site never requires touching
the layout code.

---

## Quick start

```bash
npm install           # install dependencies
npm run dev           # dev server at http://localhost:4321
npm run build         # production build → dist/
npm run preview       # serve the production build locally
npx astro check       # type-check .astro / .ts files and content
```

Requires Node.js ≥ 22. No paid services, API keys, databases or trackers are used.

---

## Project structure

```
├── .github/workflows/deploy.yml   GitHub Pages CI (build + deploy on push to main)
├── astro.config.mjs               Site URL, base path, prefetch, build options
├── public/                        Copied as-is to the site root
│   ├── cv/                        → put CV.pdf here
│   ├── media/                     → self-hosted videos & posters
│   ├── models/                    → .glb / .gltf 3D models
│   ├── favicon.svg, apple-touch-icon.png, og-default.png
└── src/
    ├── config/
    │   ├── site.ts                ★ Name, title, tagline, email, navigation, profiles, CV
    │   └── categories.ts          ★ Project categories (filters are generated from this)
    ├── content.config.ts          Content schemas (validated at build time with Zod)
    ├── content/
    │   ├── projects/*.md          ★ One Markdown file per project (_template.md = template)
    │   └── data/*.yaml            ★ Education, experience, publications, supervision,
    │                                talks, awards, skills, research interests
    ├── assets/projects/           Project images (optimised automatically)
    ├── layouts/BaseLayout.astro   HTML shell: head, header, main, footer, scroll-reveal
    ├── components/
    │   ├── layout/                BaseHead (SEO + theme bootstrap), Header, Footer,
    │   │                          ThemeToggle, PageHero
    │   ├── ui/                    Button, Tag, Icon, PlaceholderBadge, SectionHeading
    │   ├── sections/              Timeline, PublicationList, RecordList, SkillGrid,
    │   │                          InterestGrid, ProfileLinks, CvDownload, HeroVisual
    │   ├── projects/              ProjectGallery (filters), ProjectCard, ProjectCover
    │   └── media/                 MediaGallery, ModelViewer (3D), YouTubeEmbed
    ├── lib/
    │   ├── content.ts             Sorted, typed accessors for every collection
    │   ├── timeline.ts            Normalises education/experience into timeline entries
    │   ├── records.ts             Maps awards/talks/supervision to list rows
    │   ├── dates.ts, labels.ts    Date formatting and display labels
    │   └── paths.ts               withBase(): base-path-safe internal links
    ├── pages/                     File-based routes (see below)
    └── styles/
        ├── tokens.css             ★ Design tokens: colours (dark + light), type, spacing
        └── global.css             Reset, typography, utilities, prose, reveal animation
```

★ = the files you will edit most.

### Routes

| Route              | Content                                                        |
| ------------------ | -------------------------------------------------------------- |
| `/`                | Hero, disciplines, featured projects, interests, recent publications, career snapshot |
| `/about`           | Biography, research interests, technical expertise             |
| `/experience`      | Timelines: professional experience, internships, education     |
| `/projects`        | Filterable project gallery (`?category=<id>` deep links work)  |
| `/projects/<slug>` | Project page: facts, Markdown write-up, images, video, 3D      |
| `/research`        | Interests, publications, conferences and talks, thesis supervision |
| `/awards`          | Honors, prizes, scholarships, grants                           |
| `/cv`              | CV download, plus links into every section of the site         |
| `/contact`         | Email and professional profiles                                |
| `/sitemap.xml`, `/robots.txt`, `/404` | Generated at build time                     |

---

## Editing content

All content is validated against the schemas in `src/content.config.ts`. If a field is
missing or has the wrong type, `npm run build` fails and names the file and field.

**Placeholders:** any entry can set `placeholder: true`, which shows the amber badge. Once
you replace an entry with real information, delete that line.

**Dates** are strings: `"2024"`, `"2024-09"` or `"2024-09-15"`. End dates can be `present`.
Each date is displayed at the precision you write it in.

### Identity, links and CV — `src/config/site.ts`

- `name`, `shortName`, `title`, `tagline`, `description`, `location`, `email`
- `profiles`: GitHub, LinkedIn, Google Scholar, ORCID, ResearchGate. A profile with an empty
  `href` is hidden.
- `cv`: put the PDF in `public/cv/CV.pdf` and set `available: true`. The CV page, its menu
  item and the download buttons then appear automatically; until then they are hidden.

### Projects — `src/content/projects/*.md`

1. Copy `_template.md` to `my-project.md`. The file name becomes the URL
   (`/projects/my-project`), and files that start with `_` are ignored.
2. Fill in the frontmatter, then write the story in Markdown under it.
3. `category` must be one of the ids in `src/config/categories.ts`. To show a project under
   more than one filter, add the extra categories to `secondaryCategories`.
4. `featured: true` puts the project on the homepage (up to 3). `order` controls its
   position, and `draft: true` hides it from production builds.

**Media types** (`media:` list):

| type      | source                                         | notes                                   |
| --------- | ---------------------------------------------- | --------------------------------------- |
| `image`   | `../../assets/projects/x.jpg` (relative path)  | Resized to responsive WebP automatically |
| `video`   | `/media/<project>/demo.mp4` (in `public/`)     | Native player, optional `poster`        |
| `youtube` | `id: VIDEO_ID`                                 | Click-to-load, privacy-enhanced domain  |
| `model`   | `/models/part.glb` (in `public/`)              | Interactive 3D (rotate and zoom)        |

`cover:` uses the same relative image path as `image`. If a project has no cover, the site
draws a blueprint-style illustration for its category.

### Everything else — `src/content/data/*.yaml`

Each file is a YAML list, and every item needs a unique `id`. The comment at the top of each
file lists the allowed values for its enum fields.

| File                | Section                       | Notable fields                                   |
| ------------------- | ----------------------------- | ------------------------------------------------ |
| `education.yaml`    | Education timeline            | `degree`, `field`, `institution`, `thesis`       |
| `experience.yaml`   | Work + internships timelines  | `type: work \| internship`, `highlights`, `skills` |
| `publications.yaml` | Publications                  | `authors`, `self` (highlighted), `doi`, `status` |
| `supervision.yaml`  | Thesis supervision            | `level: bachelor \| master \| phd`, `role`       |
| `talks.yaml`        | Conferences & presentations   | `type: talk \| poster \| keynote …`              |
| `awards.yaml`       | Honors & awards               | `type: honor \| prize \| award \| scholarship …` |
| `skills.yaml`       | Technical expertise           | `group`, `items`, `order`                        |
| `interests.yaml`    | Research interests            | `title`, `description`, `keywords`               |

### Adding a project category

Add an entry to `src/config/categories.ts`. The schema, filter bar, homepage list and
project pages all pick it up. If you want it to have its own generated cover, also add a
motif to `ProjectCover.astro`.

---

## Architecture and design decisions

**Static by design.** `output: 'static'` produces plain HTML, CSS and a small amount of JS, which
GitHub Pages can serve directly. Content is read and validated at build time, so nothing runs
on a server.

**Content separated from presentation.** Pages never hard-code CV data. They call the
accessors in `src/lib/content.ts`, which handle sorting and draft filtering in one place.
Normalisers (`timeline.ts`, `records.ts`) let a small set of generic components render
several collections. For example, `RecordList` serves awards, talks and supervision.

**Progressive enhancement.** Every page works without JavaScript:

- The gallery shows all projects, and the filter bar only appears once JS is running.
- Scroll-reveal only hides elements after the `js` class is set on `<html>`.
- The mobile menu, theme toggle and 3D viewer are the only features that need JS.

**Minimal JavaScript.** Scripts are small, component-scoped and bundled by Astro. The one large
library is `<model-viewer>` (about 1 MB). It is code-split into its own chunk and only downloaded
when a 3D model scrolls near the viewport, so pages without models never load it.

**Page transitions.** Astro's `<ClientRouter />` gives cross-fade transitions between pages, and
project covers morph between the gallery and the detail page via `view-transition-name`. Links
are prefetched on hover. The header uses `transition:persist`, and its scripts are guarded so
they bind only once. All per-page scripts initialise on `astro:page-load`.

**Theming.**

- All colours are CSS custom properties in `tokens.css`. Dark ("carbon") is the default, and
  `[data-theme='light']` switches to the light ("titanium") palette.
- A tiny inline script in `<head>` applies the stored or system preference before first paint,
  so there's no flash of the wrong theme, and re-applies it after each navigation.
- To restyle the site, change the tokens rather than individual components.

**Accessibility.**

- Semantic landmarks, a skip link, and visible `:focus-visible` rings.
- `aria-current` on navigation, `aria-pressed` on filter buttons and a live region that
  announces filter results.
- Escape closes the mobile menu.
- Decorative SVGs are `aria-hidden`, and colours target WCAG AA contrast in both themes.
- All animations respect `prefers-reduced-motion`. Model auto-rotation is disabled under it too.

**SEO.** `BaseHead` emits a unique title and description, a canonical URL, Open Graph and
Twitter cards, and JSON-LD (`Person` site-wide, `CreativeWork` on project pages). The build
also generates a sitemap and `robots.txt`.

**Privacy.**

- No analytics, cookies or third-party requests on page load.
- Fonts (Inter, JetBrains Mono) are self-hosted via Fontsource.
- YouTube is only contacted after the visitor clicks play, and uses `youtube-nocookie.com`.

**Base-path safety.** Every internal link goes through `withBase()`, so moving the site to a
project repository (for example `/portfolio`) only needs `base` changed in `astro.config.mjs`.

### Dependencies

| Package                              | Purpose                          |
| ------------------------------------ | -------------------------------- |
| `astro`                              | Framework / static site generator |
| `@fontsource-variable/inter`         | Self-hosted UI typeface          |
| `@fontsource-variable/jetbrains-mono`| Self-hosted technical typeface   |
| `@google/model-viewer`               | Interactive glTF/GLB viewer      |
| `@astrojs/check`, `typescript` (dev) | `astro check` type checking      |

---

## Deployment (GitHub Pages)

The workflow in `.github/workflows/deploy.yml` builds and deploys the site on every push to
`main`. To set it up:

1. In the GitHub repository go to **Settings → Pages → Build and deployment → Source** and
   choose **GitHub Actions**.
2. Push to `main`. The site will be live at `https://kilyantalhouet.github.io`.

To use a custom domain, add `public/CNAME` containing the domain and update `site` in
`astro.config.mjs`.

