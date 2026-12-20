import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ArticleCard } from "@/components/ArticleCard";
import { JournalEmptyState } from "@/components/JournalEmptyState";
import { AssetImage } from "@/components/ui/AssetImage";
import { Reveal } from "@/components/ui/Reveal";
import { writingCopy } from "@/data/navigation";
import { profile } from "@/data/profile";
import {
  formatArticleDate,
  getAllArticles,
  getArticleBySlug,
  markdownToHtml,
  type Article,
} from "@/lib/articles";
import { articleJsonLd, buildPageMetadata } from "@/lib/seo";

type JournalRouteProps = {
  params: Promise<{ slug?: string[] }>;
};

export const dynamicParams = false;

// The optional catch-all is used so /journal/ still exports when there are no articles.
// Next.js 16 rejects an empty generateStaticParams() for a non-optional dynamic route.
export function generateStaticParams() {
  return [
    { slug: [] as string[] },
    ...getAllArticles().map((article) => ({ slug: [article.slug] })),
  ];
}

export async function generateMetadata({ params }: JournalRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const segments = slug ?? [];

  if (segments.length === 0) {
    return buildPageMetadata({
      title: writingCopy.archiveTitle,
      description: writingCopy.archiveDescription,
      path: "/journal/",
    });
  }

  if (segments.length === 1 && segments[0]) {
    const article = getArticleBySlug(segments[0]);

    if (article) {
      return buildPageMetadata({
        title: article.title,
        description: article.summary,
        path: `/journal/${article.slug}/`,
        type: "article",
        publishedTime: article.date,
        tags: article.tags,
        image:
          article.cover && article.coverAlt
            ? { path: article.cover, alt: article.coverAlt, width: 1200, height: 675 }
            : undefined,
      });
    }
  }

  return {};
}

function JournalIndex() {
  const articles = getAllArticles();

  return (
    <div className="pb-6 pt-10 sm:pt-14 lg:pt-16">
      <div className="container-editorial">
        <Link href="/" className="link-swipe eyebrow text-muted transition-colors hover:text-ink">
          <ArrowLeft aria-hidden="true" size={14} strokeWidth={1.8} />
          {writingCopy.backToHome}
        </Link>

        <header className="mt-10 border-b border-line pb-12 lg:pb-16">
          <div className="flex items-center gap-4">
            <span className="eyebrow text-accent-strong">Writing</span>
            <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
            <span className="eyebrow text-muted">
              Journal
              {articles.length > 0
                ? ` · ${articles.length} ${articles.length === 1 ? "note" : "notes"}`
                : ""}
            </span>
          </div>

          <h1 className="mt-6 max-w-4xl font-display text-[clamp(3.2rem,7.2vw,6rem)] leading-[0.94] tracking-[-0.026em] text-ink">
            The <em className="display-italic text-accent">Journal.</em>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-[1.02rem] leading-[1.8] text-muted">
            {writingCopy.archiveDescription}
          </p>
        </header>

        {articles.length === 0 ? (
          <JournalEmptyState />
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {articles.map((article, index) => (
              <Reveal key={article.slug} className="h-full" delay={(index % 2) * 80}>
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ArticleView({ article }: { article: Article }) {
  const html = markdownToHtml(article.content);
  const jsonLd = JSON.stringify(articleJsonLd(article)).replace(/</g, "\\u003c");

  return (
    <article className="pb-6 pt-10 sm:pt-14">
      <div className="container-editorial">
        <div className="mx-auto max-w-3xl">
          <Link href="/journal/" className="link-swipe eyebrow text-muted transition-colors hover:text-ink">
            <ArrowLeft aria-hidden="true" size={14} strokeWidth={1.8} />
            {writingCopy.archiveTitle}
          </Link>

          <header className="mt-10">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
              <span className="text-accent-strong">{article.tags[0]}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
              <span aria-hidden="true">·</span>
              <span>
                {article.readingTime} {writingCopy.readingTime}
              </span>
            </div>

            <h1 className="mt-5 text-balance font-display text-[clamp(2.7rem,6.2vw,4.9rem)] leading-[0.98] tracking-[-0.025em] text-ink">
              {article.title}
            </h1>

            <p className="mt-6 text-pretty text-[1.1rem] leading-[1.75] text-muted">
              {article.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-line py-5">
              <div className="flex items-center gap-3">
                <span className="h-9 w-9 shrink-0 overflow-hidden rounded-full">
                  <AssetImage
                    src="/images/profile.jpg"
                    alt="Portrait of Shehan Hasintha Ekanayake"
                    width={900}
                    height={900}
                    className="h-full w-full object-cover"
                  />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{profile.name}</p>
                  <p className="mt-0.5 text-xs text-muted">Software engineer & entrepreneur</p>
                </div>
              </div>

              <ul className="flex flex-wrap gap-2" aria-label="Tags">
                {article.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-line px-2.5 py-1 text-[11.5px] font-medium text-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </header>

          {article.cover && article.coverAlt && (
            <div className="mt-10 overflow-hidden rounded-[1.5rem] border border-line">
              <AssetImage
                src={article.cover}
                alt={article.coverAlt}
                width={1200}
                height={675}
                priority
                className="h-auto w-full"
              />
            </div>
          )}

          <div className="article-prose mt-12" dangerouslySetInnerHTML={{ __html: html }} />

          <footer className="mt-16 rounded-[1.75rem] border border-line bg-elevated p-7 sm:p-9">
            <p className="eyebrow text-muted">Written by</p>
            <p className="mt-3 font-display text-[2.1rem] leading-none tracking-[-0.015em] text-ink">
              {profile.name}
            </p>
            <p className="mt-3 max-w-xl text-sm leading-[1.75] text-muted">{profile.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/journal/" className="btn btn-outline btn-sm">
                More notes
              </Link>
              <Link href="/#contact" className="btn btn-primary btn-sm">
                Get in touch
                <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2} className="btn-icon" />
              </Link>
            </div>
          </footer>

          <div className="mt-10">
            <Link href="/journal/" className="link-swipe text-sm font-semibold text-ink">
              <ArrowLeft aria-hidden="true" size={15} strokeWidth={1.8} />
              Back to the journal
            </Link>
          </div>
        </div>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </article>
  );
}

export default async function JournalRoute({ params }: JournalRouteProps) {
  const { slug } = await params;
  const segments = slug ?? [];

  if (segments.length === 0) {
    return <JournalIndex />;
  }

  if (segments.length === 1 && segments[0]) {
    const article = getArticleBySlug(segments[0]);

    if (article) {
      return <ArticleView article={article} />;
    }
  }

  notFound();
}
