import type { Metadata } from "next";
import { profile, getSocialLinks } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { absoluteUrl, OG_IMAGE, SITE_DESCRIPTION, SITE_NAME } from "@/data/site";
import type { Article } from "@/lib/articles";

const EMAIL_PATTERN = /^mailto:/;

export function personJsonLd() {
  const sameAs = getSocialLinks()
    .filter((link) => !EMAIL_PATTERN.test(link.url))
    .map((link) => link.url);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${absoluteUrl("/")}#person`,
        name: SITE_NAME,
        alternateName: profile.shortName,
        url: absoluteUrl("/"),
        email: `mailto:${profile.email}`,
        jobTitle: [...profile.labels],
        description: SITE_DESCRIPTION,
        sameAs,
        knowsAbout: skillCategories.flatMap((category) => category.skills),
        owns: projects.map((project) => ({
          "@type": "CreativeWork",
          name: project.name,
          description: project.tagline,
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${absoluteUrl("/")}#website`,
        url: absoluteUrl("/"),
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        author: { "@id": `${absoluteUrl("/")}#person` },
      },
    ],
  };
}

export function articleJsonLd(article: Article) {
  const url = absoluteUrl(`/journal/${article.slug}/`);
  const personId = `${absoluteUrl("/")}#person`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.summary,
    datePublished: article.date,
    dateModified: article.date,
    inLanguage: "en",
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@id": personId, "@type": "Person", name: SITE_NAME, url: absoluteUrl("/") },
    publisher: { "@id": personId, "@type": "Person", name: SITE_NAME, url: absoluteUrl("/") },
    keywords: article.tags.join(", "),
    ...(article.cover
      ? {
          image: {
            "@type": "ImageObject",
            url: absoluteUrl(article.cover),
            ...(article.coverAlt ? { caption: article.coverAlt } : {}),
          },
        }
      : {}),
  };
}

export const defaultOgImage = {
  url: absoluteUrl(OG_IMAGE.path),
  width: OG_IMAGE.width,
  height: OG_IMAGE.height,
  alt: OG_IMAGE.alt,
};

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  tags?: string[];
  image?: {
    path: string;
    alt: string;
    width?: number;
    height?: number;
  };
};

export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  tags,
  image,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = `${title} — ${SITE_NAME}`;
  const imageUrl = image ? absoluteUrl(image.path) : defaultOgImage.url;
  const images = [
    {
      url: imageUrl,
      width: image?.width ?? OG_IMAGE.width,
      height: image?.height ?? OG_IMAGE.height,
      alt: image?.alt ?? defaultOgImage.alt,
    },
  ];

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      title: fullTitle,
      description,
      images,
      ...(type === "article"
        ? {
            publishedTime,
            authors: [absoluteUrl("/")],
            tags,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageUrl],
    },
  };
}
