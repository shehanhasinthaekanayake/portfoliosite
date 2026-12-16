# Publishing articles (for humans and AI agents)

The Journal is file-based. Every published article is one committed Markdown file,
and every push to the default branch triggers the GitHub Actions workflow that
validates, builds, and deploys the site. Nothing else is required — there is no
CMS, database, or API call.

## 1. Where an article lives

- Directory: `src/content/articles/`
- File name: lowercase kebab-case, ending in `.md`, for example `designing-for-context.md`
- URL: `/journal/designing-for-context/`
- Slug rule: `^[a-z0-9]+(?:-[a-z0-9]+)*$` (letters, digits, single hyphens; no spaces, underscores, or uppercase)
- One article per file.
- Files starting with `_` or `.` are ignored by the loader and the validator.
  `_template.md` and `_README.md` are intentionally ignored helpers.
- Do not rename a published file casually. There are no redirects, so changing a
  slug changes its URL and breaks existing links.

## 2. Frontmatter schema

Frontmatter is YAML between `---` lines at the top of the file.

| Field      | Required | Type            | Rules |
| ---------- | -------- | --------------- | ----- |
| `title`    | Yes      | string          | Non-empty. Must be unique across all articles. Shown as the page `<h1>`, card title, and SEO title. |
| `date`     | Yes      | date            | Use `YYYY-MM-DD` (unquoted or quoted). Acts as the publication date. Newest first. |
| `summary`  | Yes      | string          | Short plain-text description. Used on cards, meta description, and Open Graph. Avoid Markdown. |
| `tags`     | Yes      | list of strings | At least one non-empty tag. First tag is shown prominently on the article page. |
| `cover`    | No       | string          | Public-folder path starting with `/`, e.g. `/images/articles/designing-for-context/cover.png`. The file must exist inside `public/` before building. |
| `coverAlt` | With cover | string        | Required whenever `cover` is set. Describes the image for screen readers and social cards. |
| `draft`    | No       | boolean         | `draft: true` keeps the article out of the site, sitemap, home page, and journal index. Remove it or set `false` to publish. |

## 3. Body rules

- The Markdown body must not be empty.
- GitHub Flavored Markdown is supported: headings (`##`, `###`), paragraphs,
  bold/italic, lists, tables, blockquotes, inline code, fenced code blocks, links,
  and images. Start headings at `##`; the page already renders the `title` as `<h1>`.
- Prefer Markdown syntax over raw HTML. Do not embed scripts, iframes, or inline
  event handlers.
- Article links are rendered by `marked` and styled by `.article-prose` in
  `src/styles/globals.css`.
- Reading time is estimated automatically at ~200 words per minute.
- If you reference an image inside the body, save it under `public/` and use a
  root-relative path such as `/images/articles/designing-for-context/diagram.png`.
  The site applies its base path automatically to those public-folder paths.

## 4. Cover image guidance

- Save covers under `public/images/articles/<slug>/` (create the folder).
- Recommended size: 1200×630 or 16:9; keep files reasonably small (compressed
  PNG/JPEG/WebP/SVG) because they are not resized at build time.
- `cover` and `coverAlt` must be added together. Validation fails if the cover
  file is missing from `public/` or `coverAlt` is empty.

## 5. Publish workflow

1. Copy `src/content/articles/_template.md` to `src/content/articles/<slug>.md`.
2. Fill in `title`, `date`, `summary`, `tags`, and the body. Add `cover` +
   `coverAlt` only if you have an image saved under `public/`. Remove `draft: true`
   when ready.
3. Run the checks locally (Node.js 22, dependencies installed):

   ```bash
   npm run validate:content
   npm run check
   ```

   `npm run check` runs content validation, TypeScript, ESLint, the static export,
   and build-output validation. A red check blocks deployment.
4. Commit the Markdown file (and any cover/body images) and push to the default
   branch. The `Deploy to GitHub Pages` workflow validates, builds, and deploys
   the new article automatically.
5. Verify the deployed URL from the workflow run: the article page, the home
   Writing section, `/journal/`, and `/sitemap.xml` should all include it.

Keep `draft: true` while work is in progress, or use a branch/PR so the article
does not deploy until it is ready.

## 6. Example article

```md
---
title: "Designing for context: what I learned building an email AI"
date: 2026-12-20
summary: "Why understanding business context matters more than extracting fields, and what that changed in how I build."
tags:
  - AI products
  - Engineering
cover: /images/articles/designing-for-context/cover.png
coverAlt: "Diagram of an email moving through an AI understanding step into a structured data card."
---

Opening paragraph that states the problem and what the article covers.

## The problem with field extraction

A short section with a paragraph, a list, or a table.

> A pull quote or key takeaway.

## What I would do differently

Closing thoughts.
```

## 7. What must stay true

- Write only about things that actually happened, were built, or were learned.
  Do not invent metrics, customers, testimonials, awards, or experiences.
- Do not edit files in `out/` or `.next/` — they are generated build output.
- Do not place non-ignored `.md` files in `src/content/articles/` unless they are
  real articles; every non-ignored file becomes a public page.
