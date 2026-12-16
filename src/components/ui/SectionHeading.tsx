import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
};

export function SectionHeading({ id, index, eyebrow, title, description }: SectionHeadingProps) {
  const headingId = `${id}-heading`;

  return (
    <div className="mb-12 lg:mb-16">
      <div className="flex items-center gap-4">
        <span className="eyebrow text-accent-strong">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
        <span className="eyebrow text-muted">{eyebrow}</span>
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h2
          id={headingId}
          className="font-display text-[clamp(2.9rem,6.2vw,5rem)] leading-[0.96] tracking-[-0.022em] text-ink lg:col-span-7"
        >
          {title}
        </h2>
        {description && (
          <p className="max-w-md text-pretty text-[15px] leading-[1.75] text-muted lg:col-span-5 lg:justify-self-end">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
