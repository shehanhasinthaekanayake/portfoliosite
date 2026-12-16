import { Reveal } from "@/components/ui/Reveal";
import { approachCopy } from "@/data/profile";

export function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-heading" className="section-shell">
      <div className="container-editorial">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-3">
            <div className="flex items-center gap-4">
              <span className="eyebrow text-accent-strong">00</span>
              <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
              <span className="eyebrow text-muted">{approachCopy.eyebrow}</span>
            </div>
          </div>

          <Reveal className="lg:col-span-9">
            <h2
              id="approach-heading"
              className="max-w-[50rem] text-balance font-display text-[clamp(2.15rem,4.5vw,4rem)] leading-[1.06] tracking-[-0.02em] text-ink"
            >
              {approachCopy.statement}
            </h2>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 sm:gap-8 lg:mt-10 lg:gap-12">
              {approachCopy.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="text-pretty text-[15.5px] leading-[1.8] text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-12 grid border-t border-line sm:grid-cols-3 lg:mt-16">
              {approachCopy.principles.map((principle, index) => (
                <div
                  key={principle.title}
                  className="border-b border-line py-6 last:border-b-0 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0"
                >
                  <dt className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-accent-strong">
                      0{index + 1}
                    </span>
                    <span className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
                      {principle.title}
                    </span>
                  </dt>
                  <dd className="mt-2.5 text-sm leading-[1.7] text-muted">{principle.description}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
