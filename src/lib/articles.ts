import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

export const ARTICLES_DIRECTORY = path.join(process.cwd(), "src", "content", "articles");

export type Article = {
  slug: string;
  title: string;
  /** ISO date: YYYY-MM-DD */
  date: string;
  summary: string;
  tags: string[];
  cover?: string;
  coverAlt?: string;
  content: string;
  readingTime: number;
};

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function normalizeDate(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string" && value.trim()) {
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toISOString().slice(0, 10);
    }
  }
  return "";
}

function estimateReadingTime(markdown: string): number {
  const plainText = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_~\-|]/g, " ");
  const words = plainText.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function parseArticleFile(fileName: string): Article | null {
  if (!fileName.endsWith(".md")) return null;
  if (fileName.startsWith("_") || fileName.startsWith(".")) return null;

  const slug = fileName.slice(0, -3);
  if (!SLUG_PATTERN.test(slug)) {
    throw new Error(
      `Article filename "${fileName}" must be lowercase kebab-case (for example "my-first-note.md").`,
    );
  }

  const filePath = path.join(ARTICLES_DIRECTORY, fileName);
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);

  if (data.draft === true) return null;

  const title = typeof data.title === "string" ? data.title.trim() : "";
  const summary = typeof data.summary === "string" ? data.summary.trim() : "";
  const date = normalizeDate(data.date);
  const tags = Array.isArray(data.tags)
    ? data.tags.filter((tag): tag is string => typeof tag === "string" && tag.trim().length > 0)
    : [];

  const problems: string[] = [];
  if (!title) problems.push("title");
  if (!date) problems.push("date (use YYYY-MM-DD)");
  if (!summary) problems.push("summary");
  if (tags.length === 0) problems.push("tags (at least one)");
  if (typeof data.cover === "string" && data.cover.trim() && !(typeof data.coverAlt === "string" && data.coverAlt.trim())) {
    problems.push("coverAlt (required when cover is set)");
  }
  if (problems.length > 0) {
    throw new Error(`Article "${fileName}" is missing or has invalid frontmatter: ${problems.join(", ")}.`);
  }

  const body = content.trim();
  if (!body) {
    throw new Error(`Article "${fileName}" has no Markdown content.`);
  }

  return {
    slug,
    title,
    date,
    summary,
    tags,
    cover: typeof data.cover === "string" && data.cover.trim() ? data.cover.trim() : undefined,
    coverAlt: typeof data.coverAlt === "string" && data.coverAlt.trim() ? data.coverAlt.trim() : undefined,
    content: body,
    readingTime: estimateReadingTime(body),
  };
}

export function getAllArticles(): Article[] {
  if (!fs.existsSync(ARTICLES_DIRECTORY)) return [];

  return fs
    .readdirSync(ARTICLES_DIRECTORY)
    .map(parseArticleFile)
    .filter((article): article is Article => article !== null)
    .sort((a, b) => (a.date === b.date ? a.slug.localeCompare(b.slug) : b.date.localeCompare(a.date)));
}

export function getArticleBySlug(slug: string): Article | undefined {
  return getAllArticles().find((article) => article.slug === slug);
}

export function markdownToHtml(markdown: string): string {
  return marked.parse(markdown, { async: false, gfm: true }) as string;
}

export function formatArticleDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
