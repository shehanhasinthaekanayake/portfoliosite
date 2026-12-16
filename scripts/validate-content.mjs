import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const root = process.cwd();
const articlesDir = path.join(root, "src", "content", "articles");
const publicDir = path.join(root, "public");
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const errors = [];
const warnings = [];
let checked = 0;

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function normalizeDate(value) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value.trim())) {
    const parsed = new Date(`${value.trim()}T00:00:00Z`);
    if (!Number.isNaN(parsed.getTime())) return value.trim();
  }
  return "";
}

if (!fs.existsSync(articlesDir)) {
  errors.push("Missing src/content/articles directory.");
} else {
  const files = fs
    .readdirSync(articlesDir)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_") && !file.startsWith("."))
    .sort();

  const seenTitles = new Map();

  for (const file of files) {
    checked += 1;
    const slug = file.slice(0, -3);
    const fileErrors = [];

    if (!slugPattern.test(slug)) {
      fileErrors.push("filename must be lowercase kebab-case");
    }

    let parsed;
    try {
      parsed = matter(fs.readFileSync(path.join(articlesDir, file), "utf8"));
    } catch (error) {
      errors.push(`${file}: could not parse frontmatter (${error.message})`);
      continue;
    }

    const { data, content } = parsed;

    if (!isNonEmptyString(data.title)) fileErrors.push("missing title");
    if (!normalizeDate(data.date)) fileErrors.push("missing or invalid date (use YYYY-MM-DD)");
    if (!isNonEmptyString(data.summary)) fileErrors.push("missing summary");
    if (!Array.isArray(data.tags) || data.tags.filter(isNonEmptyString).length === 0) {
      fileErrors.push("tags must be a non-empty list");
    }
    if (data.draft !== undefined && typeof data.draft !== "boolean") {
      fileErrors.push("draft must be true or false");
    }
    if (data.cover !== undefined) {
      if (!isNonEmptyString(data.cover)) {
        fileErrors.push("cover must be a public-folder path such as /images/articles/cover.jpg");
      } else if (!fs.existsSync(path.join(publicDir, data.cover.replace(/^\/+/, "")))) {
        fileErrors.push(`cover file not found in public/: ${data.cover}`);
      }
      if (!isNonEmptyString(data.coverAlt)) {
        fileErrors.push("coverAlt is required when cover is set (for accessibility)");
      }
    }
    if (!content.trim()) fileErrors.push("Markdown body is empty");

    if (isNonEmptyString(data.title)) {
      const normalizedTitle = data.title.trim().toLowerCase();
      if (seenTitles.has(normalizedTitle)) {
        fileErrors.push(`duplicate title also used by ${seenTitles.get(normalizedTitle)}`);
      } else {
        seenTitles.set(normalizedTitle, file);
      }
    }

    if (data.draft === true) {
      warnings.push(`${file}: draft=true — will not be published`);
    }

    for (const message of fileErrors) {
      errors.push(`${file}: ${message}`);
    }
  }
}

if (warnings.length > 0) {
  for (const warning of warnings) console.warn(`⚠ ${warning}`);
}

if (errors.length > 0) {
  console.error(`✖ Content validation failed with ${errors.length} problem(s):`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(
  checked === 0
    ? "✓ Content validation passed (no articles yet — journal section will show its empty state)."
    : `✓ Content validation passed (${checked} article${checked === 1 ? "" : "s"} checked).`,
);
