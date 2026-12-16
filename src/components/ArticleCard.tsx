import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AssetImage } from "@/components/ui/AssetImage";
import { writingCopy } from "@/data/navigation";
import { formatArticleDate, type Article } from "@/lib/articles";

export function ArticleCard({ article }: { article: Article }) {
  const href = `/journal/${article.slug}/`;

  return (
    <article className="card-surface group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-6 transition-colors duration-300 hover:border-line-strong sm:p-7">
      {article.cover && article.coverAlt && (
        <div className="mb-6 overflow-hidden rounded-[1.2rem] border border-line">
          <AssetImage
            src={article.cover}
            alt={article.coverAlt}
            width={1200}
            height={675}
            className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
        </div>
      )}

      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
        <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
        <span aria-hidden="true">·</span>
        <span>
          {article.readingTime} {writingCopy.readingTime}
        </span>
      </div>

      <h3 className="mt-4 font-display text-[2.05rem] leading-[1.04] tracking-[-0.018em] text-ink sm:text-[2.3rem]">
        <Link
          href={href}
          className="after:absolute after:inset-0 after:rounded-[1.75rem] after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
        >
          {article.title}
        </Link>
      </h3>

      <p className="mt-3.5 text-pretty text-sm leading-[1.78] text-muted">{article.summary}</p>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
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
        <span className="link-swipe text-[13px] font-semibold text-ink" aria-hidden="true">
          {writingCopy.readArticle}
          <ArrowUpRight size={14} strokeWidth={2} />
        </span>
      </div>
    </article>
  );
}
