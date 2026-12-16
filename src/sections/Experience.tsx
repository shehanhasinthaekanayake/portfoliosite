import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { careerCopy } from "@/data/profile";
import { capabilities, careerChapters, roles } from "@/data/experience";

type TimelineEntry = {
  id: string;
  kind: "role" | "chapter";
  kicker: string;
  title: string;
  organization?: string;
  description: string;
  highlights: string[];
};

function buildTimeline(): TimelineEntry[] {
  const roleEntries: TimelineEntry[] = roles.map((role) => ({
    id: role.id,
    kind: "role",
    kicker: `${role.start} — ${role.end}`,
    title: role.title,
    organization: role.company,
    description: role.summary,
    highlights: role.highlights,
  }));

  const chapterEntries: TimelineEntry[] = careerChapters.map((chapter) => ({
    id: chapter.id,
    kind: "chapter",
    kicker: chapter.kicker,
    title: chapter.title,
    description: chapter.description,
    highlights: chapter.highlights,
  }));

  return [...roleEntries, ...chapterEntries];
}

export function Experience() {
  const timeline = buildTimeline();

  return (
    <section id="experience" aria-labelledby="experience-heading" className="section-shell">
      <div className="container-editorial">
        <SectionHeading
          id="experience"
          index={careerCopy.index}
          eyebrow={careerCopy.eyebrow}
          title={
            <>
              Six years of <em className="display-italic text-accent">building.</em>
            </>
          }
          description={careerCopy.description}
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="flex items-end gap-3">
                <span className="font-display text-[clamp(5rem,9vw,7.25rem)] leading-[0.78] tracking-[-0.04em] text-ink">
                  {careerCopy.tenureValue}
                </span>
                <span className="max-w-[8.5rem] pb-1.5 text-sm font-semibold leading-[1.35] text-muted">
                  {careerCopy.tenureUnit}
                </span>
              </div>
              <p className="mt-6 max-w-sm text-pretty text-sm leading-[1.8] text-muted">
                {careerCopy.tenureNote}
              </p>

              <div className="mt-9 border-t border-line pt-6">
                <h3 className="eyebrow text-muted">{careerCopy.capabilitiesTitle}</h3>
                <ul className="mt-5 space-y-4">
                  {capabilities.map((capability) => (
                    <li key={capability.title} className="grid grid-cols-[auto_1fr] gap-3">
                      <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 rounded-full bg-accent" />
                      <span>
                        <span className="block text-sm font-semibold tracking-[-0.005em] text-ink">
                          {capability.title}
                        </span>
                        <span className="mt-0.5 block text-[13px] leading-[1.65] text-muted">
                          {capability.description}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <ol className="relative">
              <span
                aria-hidden="true"
                className="absolute bottom-3 left-[9px] top-3 w-px bg-line"
              />
              {timeline.map((entry, index) => (
                <li key={entry.id} className="relative pb-8 pl-10 last:pb-0 sm:pl-12">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-line-strong bg-canvas"
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        entry.kind === "role" ? "bg-accent" : "bg-ink"
                      }`}
                    />
                  </span>

                  <Reveal delay={index * 70}>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <span className="eyebrow text-accent-strong">{entry.kicker}</span>
                      {entry.organization && (
                        <>
                          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-line-strong" />
                          <span className="eyebrow text-muted">{entry.organization}</span>
                        </>
                      )}
                    </div>

                    <div className="mt-3.5 rounded-[1.5rem] border border-line bg-elevated p-6 transition-colors duration-300 hover:border-line-strong sm:p-7">
                      <h3 className="font-display text-[2.05rem] leading-[1.04] tracking-[-0.015em] text-ink sm:text-[2.4rem]">
                        {entry.title}
                      </h3>
                      {entry.organization && (
                        <p className="mt-1.5 text-sm font-medium text-muted">{entry.organization}</p>
                      )}
                      <p className="mt-3.5 max-w-2xl text-pretty text-[15px] leading-[1.8] text-muted">
                        {entry.description}
                      </p>

                      <ul className="mt-6 grid gap-x-6 gap-y-2.5 border-t border-line pt-5 sm:grid-cols-2">
                        {entry.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-baseline gap-3 text-[13.5px] leading-[1.65] text-ink/85">
                            <span aria-hidden="true" className="h-px w-3.5 shrink-0 translate-y-[-3px] bg-accent" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
