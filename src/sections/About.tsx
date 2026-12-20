import { Reveal } from "@/components/ui/Reveal";
import { AssetImage } from "@/components/ui/AssetImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutCopy, profile } from "@/data/profile";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-shell">
      <div className="container-editorial">
        <SectionHeading
          id="about"
          index={aboutCopy.index}
          eyebrow={aboutCopy.eyebrow}
          title={
            <>
              Engineer by craft. <em className="display-italic text-accent">Product builder</em> by
              instinct.
            </>
          }
          description={aboutCopy.description}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <div className="relative overflow-hidden rounded-[2rem] bg-ink p-7 text-canvas sm:p-9">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full border border-canvas/10"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-10 -right-10 h-44 w-44 rounded-full border border-canvas/10"
                  />
                  <span className="eyebrow text-canvas/60">A note to self</span>
                  <blockquote className="relative mt-10 text-balance font-display text-[clamp(2.5rem,4.2vw,3.6rem)] leading-[1.02] tracking-[-0.02em] text-canvas">
                    “{aboutCopy.quote}”
                  </blockquote>
                  <div className="relative mt-12 flex items-center gap-3 border-t border-canvas/15 pt-5">
                    <span className="h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-accent">
                      <AssetImage
                        src="/images/profile.jpg"
                        alt="Portrait of Shehan Hasintha Ekanayake"
                        width={900}
                        height={900}
                        className="h-full w-full object-cover"
                      />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-canvas">{profile.name}</p>
                      <p className="mt-0.5 text-xs text-canvas/65">
                        Software engineer & entrepreneur
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-[1.75rem] border border-line bg-elevated p-6 sm:p-7">
                  <h3 className="eyebrow text-muted">Right now</h3>
                  <dl className="mt-5 space-y-4">
                    {aboutCopy.now.map((item) => (
                      <div key={item.label} className="grid gap-1 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
                        <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-accent-strong sm:pt-1">
                          {item.label}
                        </dt>
                        <dd className="text-sm leading-[1.7] text-ink/85">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <p className="text-balance font-display text-[clamp(1.7rem,2.8vw,2.3rem)] leading-[1.25] tracking-[-0.012em] text-ink">
                {aboutCopy.lead}
              </p>

              <div className="mt-8 space-y-5 border-t border-line pt-8">
                {aboutCopy.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 36)}
                    className="text-pretty text-[15.5px] leading-[1.88] text-muted"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-10 flex items-center gap-4">
                <span className="font-display text-[2.4rem] italic leading-none text-ink">
                  {profile.firstName}
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-line" />
                <span className="eyebrow text-muted">Engineer · Builder</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
