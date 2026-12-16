import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArticleCard } from "@/components/ArticleCard";
import { JournalEmptyState } from "@/components/JournalEmptyState";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { writingCopy } from "@/data/navigation";
import { getAllArticles } from "@/lib/articles";

export function Writing() {
  const articles = getAllArticles();
  const visible = articles.slice(0, 3);

  return (
    <section id="writing" aria-labelledby="writing-heading" className="section-shell">
      <div className="container-editorial">
        <SectionHeading
          id="writing"
          index={writingCopy.index}
          eyebrow={writingCopy.eyebrow}
          title={
            <>
              Notes from the <em className="display-italic text-accent">build.</em>
            </>
          }
          description={writingCopy.description}
        />

        {articles.length === 0 ? (
          <Reveal>
            <JournalEmptyState />
          </Reveal>
        ) : (
          <>
            <div className={`grid gap-6 ${visible.length === 1 ? "max-w-2xl" : "md:grid-cols-2"}`}>
              {visible.map((article, index) => (
                <Reveal key={article.slug} className="h-full" delay={index * 80}>
                  <ArticleCard article={article} />
                </Reveal>
              ))}
            </div>
            <div className="mt-8 flex justify-end">
              <Link href="/journal/" className="link-swipe text-sm font-semibold text-ink">
                Browse all notes
                <ArrowRight aria-hidden="true" size={15} strokeWidth={2} />
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
