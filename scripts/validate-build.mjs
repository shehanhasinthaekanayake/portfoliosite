import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "out");
const errors = [];

function normalizeBasePath(value) {
  const trimmed = (value ?? "").trim();
  if (!trimmed || trimmed === "/") return "";
  return `/${trimmed.replace(/^\/+|\/+$/g, "")}`;
}

const basePath = normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH);

function exists(relativePath) {
  return fs.existsSync(path.join(outDir, relativePath));
}

function walk(directory) {
  const entries = fs.readdirSync(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...walk(fullPath));
    else files.push(fullPath);
  }
  return files;
}

if (!fs.existsSync(outDir)) {
  console.error("✖ Build validation failed: out/ directory not found. Run `npm run build` first.");
  process.exit(1);
}

const requiredFiles = [
  "index.html",
  "404.html",
  "journal/index.html",
  "sitemap.xml",
  "robots.txt",
  "og-image.png",
  ".nojekyll",
];

for (const file of requiredFiles) {
  if (!exists(file)) errors.push(`Missing required exported file: out/${file}`);
}

const articlesDir = path.join(root, "src", "content", "articles");
if (fs.existsSync(articlesDir)) {
  const articleSlugs = fs
    .readdirSync(articlesDir)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_") && !file.startsWith("."))
    .map((file) => file.slice(0, -3));

  for (const slug of articleSlugs) {
    if (!exists(`journal/${slug}/index.html`)) {
      errors.push(`Missing exported article page: out/journal/${slug}/index.html`);
    }
  }
}

if (exists("index.html")) {
  const home = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
  const checks = [
    ["<title", "home page title"],
    ['name="description"', "meta description"],
    ['property="og:title"', "Open Graph title"],
    ['property="og:image"', "Open Graph image"],
    ['name="twitter:card"', "Twitter card"],
    ['rel="canonical"', "canonical link"],
    ['"@type":"Person"', "Person structured data"],
    ["Pulsy", "Pulsy project content"],
  ];

  for (const [needle, label] of checks) {
    if (!home.includes(needle)) errors.push(`out/index.html is missing ${label} (${needle})`);
  }
}

if (exists("sitemap.xml")) {
  const sitemap = fs.readFileSync(path.join(outDir, "sitemap.xml"), "utf8");
  if (!sitemap.includes("<urlset")) errors.push("out/sitemap.xml is not a valid urlset document");
  if (!sitemap.includes("/journal/")) errors.push("out/sitemap.xml does not include the journal route");
}

if (exists("robots.txt")) {
  const robots = fs.readFileSync(path.join(outDir, "robots.txt"), "utf8");
  if (!robots.includes("Sitemap:")) errors.push("out/robots.txt does not declare a Sitemap");
}

// Verify every root-relative href/src in exported HTML resolves inside out/ and carries the base path.
const htmlFiles = walk(outDir).filter((file) => file.endsWith(".html"));
const referencePattern = /(?:href|src)="(\/[^"]*)"/g;
const ignoredPrefixes = ["/_next/image", "/_next/static/media/"];
let referencesChecked = 0;

function resolvesInOut(pathname) {
  const clean = decodeURIComponent(pathname.split("?")[0].split("#")[0]);
  const relative = clean.replace(/^\/+/, "");
  if (!relative) return exists("index.html");
  if (relative.endsWith("/")) return exists(`${relative}index.html`);
  if (exists(relative)) return true;
  if (!path.extname(relative) && exists(`${relative}/index.html`)) return true;
  return exists(path.join(relative, "index.html"));
}

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const label = path.relative(outDir, file);
  let match;
  while ((match = referencePattern.exec(html)) !== null) {
    const raw = match[1];
    if (raw.startsWith("//")) continue;

    referencesChecked += 1;

    if (basePath && !raw.startsWith(`${basePath}/`) && raw !== basePath) {
      errors.push(`${label}: root-relative URL "${raw}" is missing base path "${basePath}"`);
      continue;
    }

    const withoutBase = basePath ? raw.slice(basePath.length) || "/" : raw;
    if (ignoredPrefixes.some((prefix) => withoutBase.startsWith(prefix))) continue;

    if (!resolvesInOut(withoutBase)) {
      errors.push(`${label}: broken internal reference "${raw}"`);
    }
  }
}

const assetDir = path.join(outDir, "_next", "static");
if (!fs.existsSync(assetDir)) errors.push("Missing exported _next/static assets");

if (errors.length > 0) {
  console.error(`✖ Build validation failed with ${errors.length} problem(s):`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(
  `✓ Build validation passed (${htmlFiles.length} HTML files, ${referencesChecked} internal references checked${
    basePath ? `, base path "${basePath}"` : ", root base path"
  }).`,
);
