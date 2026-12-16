import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/data/site";
import { getAllArticles } from "@/lib/articles";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getAllArticles();
  const latestArticleDate = articles[0] ? new Date(`${articles[0].date}T00:00:00Z`) : undefined;

  return [
    {
      url: absoluteUrl("/"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: absoluteUrl("/journal/"),
      ...(latestArticleDate ? { lastModified: latestArticleDate } : {}),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...articles.map((article) => ({
      url: absoluteUrl(`/journal/${article.slug}/`),
      lastModified: new Date(`${article.date}T00:00:00Z`),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
