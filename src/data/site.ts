const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://shehan-develop.github.io/portfoliosite";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

function normalizeBasePath(value: string | undefined): string {
  const trimmed = (value ?? "").trim();
  if (!trimmed || trimmed === "/") return "";
  return `/${trimmed.replace(/^\/+|\/+$/g, "")}`;
}

export const BASE_PATH = normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH);

export const SITE_NAME = "Shehan Hasintha Ekanayake";
export const SITE_TITLE = "Shehan Hasintha Ekanayake — Software Engineer & AI Product Builder";
export const SITE_DESCRIPTION =
  "Portfolio of Shehan Hasintha Ekanayake — senior software engineer, AI product builder, and entrepreneur. Building Pulsy and exploring what's possible with technology.";

export const OG_IMAGE = {
  path: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Shehan Hasintha Ekanayake — Building technology. Creating products. Exploring what's possible.",
};

/** Prefix a public-folder path with the configured base path, for use in plain `<img>` tags. */
export function assetPath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

/** Build an absolute URL for routes and public-folder assets (SITE_URL already includes any GitHub Pages repo path). */
export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${normalized}`;
}
