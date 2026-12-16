# Shehan Hasintha Ekanayake — Portfolio

Personal portfolio of **Shehan Hasintha Ekanayake** — senior software engineer,
AI product builder, and entrepreneur. The site presents selected work (Pulsy),
experience, technical expertise, the Journal, and contact information.

It is a fully static site: Next.js App Router with `output: "export"`, TypeScript,
Tailwind CSS v4, React 19, and Lucide icons. There is no backend, no database, and
no paid dependency. Content is separated from the UI so it can be edited by hand
or by a future AI agent.

## Tech stack

- **Framework:** Next.js 16 (App Router, static export, Turbopack), React 19
- **Language:** TypeScript (strict, `noUncheckedIndexedAccess`, `noUnusedLocals`)
- **Styling:** Tailwind CSS v4 with CSS custom properties for light/dark themes
- **Fonts:** Instrument Serif, Manrope, JetBrains Mono via `next/font/google`
- **Articles:** Markdown files parsed at build time with `gray-matter` + `marked`
- **Icons:** `lucide-react` plus two inline SVG brand marks (GitHub, LinkedIn)
- **Hosting:** GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`)

## Local development

Requirements: Node.js 22 (see `.nvmrc`; `>=20.9.0` is the minimum).

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command                  | What it does |
| ------------------------ | ------------ |
| `npm run dev`            | Start the dev server |
| `npm run build`          | Static export into `out/` |
| `npm run start`          | Serve the exported `out/` folder locally |
| `npm run typecheck`      | `tsc --noEmit` |
| `npm run lint`           | ESLint (Next.js core web vitals + TypeScript rules) |
| `npm run validate:content` | Validate Markdown article frontmatter and covers |
| `npm run validate:build` | Validate the exported `out/` folder (required files, SEO, internal links, base path) |
| `npm run check`          | Full chain: validate content → typecheck → lint → build → validate build |

## Editing content

All personal, project, and site data live in `src/data/`; all page copy lives in
typed objects next to it. `src/app/` and `src/sections/` only render that data.

### Personal information and social links — `src/data/profile.ts`

- `profile`: name, role line, headline, description, labels, email, and social links.
- **Email:** `shehan.hasintha.ekanayake@gmail.com`
- **GitHub:** `https://github.com/Shehan-develop` (`@Shehan-develop`) — set from the
  local git identity and confirmed to exist. Change it if a different account
  should be shown.
- **LinkedIn:** intentionally empty. Add the profile URL to `linkedinUrl` (and a
  handle to `linkedinHandle` if wanted) and the link appears automatically in the
  hero, footer, contact card, and structured data. Nothing renders while it is blank.
- `heroCopy`, `approachCopy`, `aboutCopy`, `contactCopy`, `careerCopy`: section copy
  strings (eyebrows, descriptions, paragraphs, principles, CTA labels).
- The large editorial headlines live in JSX in `src/sections/*.tsx` (for example
  `src/sections/Work.tsx` and the hero lines in `src/sections/Hero.tsx`) because
  each accent word is wrapped in `<em className="display-italic text-accent">` for
  styling. Edit the headline text in those section files; everything else about
  the sections is driven by the data files.

### Selected work — `src/data/projects.ts`

`projects` is a typed array. Only **Pulsy** is listed (verified from the brief):

- Role: `Founder · Product Builder`
- Description: AI-powered email processing and business automation — turns
  incoming emails and attachments into structured data through configurable
  extraction workflows.

To add a future verified project, append an object matching the `Project` type:
`slug`, `name`, `tagline`, `role`, `featured`, `summary`, `highlights[]`, `tags[]`,
and optional `image` and `links`. Only one project should have `featured: true`;
the rest render as cards in the grid, next to the "Next case study" placeholder.

The Pulsy visual at `public/images/projects/pulsy-preview.svg` is a concept
illustration. Replace its file (or update `image.src`) with a real product
screenshot when one is available.

### Experience — `src/data/experience.ts`

- `roles`: intentionally empty so no employer, title, or date is fabricated. Add
  real roles using the schema shown in the comment at the top of the array; they
  render at the top of the timeline.
- `careerChapters`: three truthful chapters (Foundation, Craft, Next chapter)
  summarizing the ~6 years of experience described in the brief.
- `capabilities`: the "What I bring" list beside the timeline.

### Technical expertise — `src/data/skills.ts`

Six categories with the exact skill lists from the brief (Backend, Frontend,
Mobile, Cloud & Infrastructure, Databases & Messaging, AI & Architecture). No
proficiency percentages or progress bars are used.

### Journal articles — `src/content/articles/`

Add one Markdown file per article, lowercase kebab-case:

```text
src/content/articles/my-first-note.md  ->  /journal/my-first-note/
```

Required frontmatter: `title`, `date` (`YYYY-MM-DD`), `summary`, `tags`.
Optional: `cover`, `coverAlt` (required when `cover` is set), `draft`.
Set `draft: true` to keep an article unpublished. Files starting with `_` or `.`
are ignored — `_template.md` is a ready-to-copy starting point.

The full schema, publishing steps, and AI-agent instructions are in
[`docs/AI_PUBLISHING.md`](docs/AI_PUBLISHING.md). With zero articles the home
Writing section and `/journal/` show a designed empty state; the first published
article replaces it automatically.

### Site URL, base path, and SEO — `src/data/site.ts`, `src/lib/seo.ts`

- `NEXT_PUBLIC_SITE_URL`: absolute site root used for canonical URLs, Open Graph,
  Twitter cards, JSON-LD, `sitemap.xml`, and `robots.txt`. Default:
  `https://shehan-develop.github.io/portfoliosite`. If the repository is not named
  `portfoliosite`, update this default or set the variable at build time. In CI it
  is supplied automatically from the Pages configuration.
- `NEXT_PUBLIC_BASE_PATH`: sub-path the site is served from (for example
  `/portfoliosite`). Default: empty (root). In CI it is supplied automatically
  from the Pages configuration. Use `MSYS_NO_PATHCONV=1` in Git Bash on Windows
  when passing a value like `/portfoliosite` to an npm script.
- `public/og-image.png` (1200×630) is the default social preview image.
- `src/app/icon.svg` and `src/app/apple-icon.svg` are the favicons.
- Product/service/rating structured data is limited to facts on the page:
  `Person`, `WebSite`, `BlogPosting`, and Pulsy as a `CreativeWork`.

## Project structure

```text
.github/workflows/deploy.yml     GitHub Pages build + deploy workflow
docs/AI_PUBLISHING.md            Article schema and publishing guide for agents
public/
  .nojekyll                      Tells GitHub Pages to serve files starting with "_"
  og-image.png                   Default Open Graph / Twitter image (1200x630)
  images/projects/pulsy-preview.svg
scripts/
  validate-content.mjs           Frontmatter/cover validation for articles
  validate-build.mjs             Export validation (files, SEO, links, base path)
src/
  app/
    layout.tsx                   Root layout, fonts, theme boot script, global SEO, JSON-LD
    page.tsx                     Home page composition
    journal/[[...slug]]/page.tsx Journal index + article pages (optional catch-all)
    not-found.tsx                404 page
    sitemap.ts, robots.ts        Static SEO routes
    icon.svg, apple-icon.svg     Favicons
  components/                    Header, Footer, Logo, ProjectCard, ArticleCard, ...
  content/articles/              Markdown articles (+ _template.md, _README.md)
  data/                          profile, projects, experience, skills, navigation, site
  lib/                           articles.ts (Markdown loader), seo.ts (metadata/JSON-LD)
  sections/                      Hero, Approach, Work, Experience, Expertise, Writing, About, Contact
  styles/globals.css             Design tokens, light/dark themes, prose typography
next.config.ts                   output: "export", trailingSlash, basePath, unoptimized images
```

### Why `/journal/[[...slug]]` is an optional catch-all

Next.js 16 with `output: "export"` rejects a dynamic route whose
`generateStaticParams()` returns an empty array. Because the Journal may legitimately
have zero articles, the index (`slug: []`) and article pages (`slug: [slug]`) share
one optional catch-all route. Adding the first Markdown file automatically adds its
article page to the export.

## Deploying to GitHub Pages

The workflow in `.github/workflows/deploy.yml` runs on every push to `main` (or
`master`) and can be triggered manually from the Actions tab. It installs
dependencies with `npm ci`, validates content, runs TypeScript and ESLint,
reads the Pages base path/URL from `actions/configure-pages`, builds the static
export, validates `out/`, uploads the Pages artifact, and deploys it.

One-time setup:

1. Create a GitHub repository. For the default project URL
   `https://<user>.github.io/portfoliosite/`, name it `portfoliosite`. A repository
   named `<user>.github.io` serves from the root instead — the workflow handles
   both because the base path and site URL come from GitHub Pages, not hard-coded
   values.
2. Push this project to the repository's default branch:

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/<user>/<repo>.git
   git push -u origin main
   ```

3. In the repository, open **Settings → Pages → Build and deployment** and set
   **Source** to **GitHub Actions**. (If Pages is not enabled, `configure-pages`
   cannot read the base path and the build job fails.)
4. Open the **Actions** tab and watch the **Deploy to GitHub Pages** run. The deploy
   job's URL is the live site address; the deployment record also appears under
   **Settings → Pages** / **Deployments**.

### Deployment verification status

- Local checks (`npm run check`) pass, including a base-path build with
  `NEXT_PUBLIC_BASE_PATH=/portfoliosite` and
  `NEXT_PUBLIC_SITE_URL=https://shehan-develop.github.io/portfoliosite`, and a
  smoke test that published and then removed a temporary Markdown article.
- **The workflow has not been run on GitHub yet** — this workspace has no git
  remote and nothing has been pushed. Treat the live deployment as unverified until
  the first Actions run succeeds and the published URL is opened and checked
  (home, `/journal/`, an article if present, `404`, `sitemap.xml`, `robots.txt`).

## Accessibility, performance, and SEO notes

- Semantic landmarks, one `<h1>` per page, skip-to-content link, visible focus states.
- Mobile navigation is a disclosure button (`aria-expanded` / `aria-controls`);
  Escape closes it and returns focus to the button.
- Light and dark themes follow `prefers-color-scheme` until the user chooses one;
  the choice is stored in `localStorage` and applied before first paint.
- `prefers-reduced-motion` disables animations/transitions and reveals all content.
- Static export with no client-side data fetching; images use explicit dimensions
  to avoid layout shift. The exported site loads a small amount of client JS for
  the header, theme toggle, reveal animation, and copy-email button.
- `sitemap.xml`, `robots.txt`, canonical URLs, Open Graph, Twitter cards,
  `Person`/`WebSite`/`BlogPosting` JSON-LD are generated at build time.
