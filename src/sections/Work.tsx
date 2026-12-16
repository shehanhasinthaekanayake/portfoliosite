import { ArrowUpRight } from "lucide-react";
import { ProjectCard, ProjectPlaceholder } from "@/components/ProjectCard";
import { AssetImage } from "@/components/ui/AssetImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  getFeaturedProject,
  getSecondaryProjects,
  workCopy,
  type Project,
} from "@/data/projects";

function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded-[2rem] border border-line bg-elevated shadow-[0_44px_90px_-64px_rgba(0,0,0,0.34)]">
      <div className="grid lg:grid-cols-12">
        <div className="flex items-center border-b border-line bg-[#151410] p-4 sm:p-6 lg:col-span-7 lg:border-b-0 lg:border-r lg:p-8">
          {project.image ? (
            <div className="w-full overflow-hidden rounded-[1.35rem] border border-white/10 bg-[#151410]">
              <AssetImage
                src={project.image.src}
                alt={project.image.alt}
                width={project.image.width}
                height={project.image.height}
                className="h-auto w-full"
              />
            </div>
          ) : (
            <div className="flex aspect-[4/3] w-full items-center justify-center rounded-[1.35rem] border border-white/10 bg-[#1c1b17]">
              <span className="font-display text-[8rem] italic leading-none text-[#ff6a3d]">
                {project.name.charAt(0)}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col p-6 sm:p-8 lg:col-span-5 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="eyebrow inline-flex items-center gap-2 text-accent-strong">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              {workCopy.featuredLabel} · 01
            </span>
            <span className="rounded-full border border-line px-3 py-1 text-[11.5px] font-medium text-muted">
              {project.role}
            </span>
          </div>

          <h3 className="mt-6 font-display text-[clamp(3.3rem,5vw,4.6rem)] leading-[0.9] tracking-[-0.025em] text-ink">
            {project.name}
          </h3>
          <p className="mt-4 max-w-md text-pretty text-base font-medium leading-[1.65] text-ink/90">
            {project.tagline}
          </p>
          <p className="mt-4 text-pretty text-sm leading-[1.8] text-muted">{project.summary}</p>

          <ol className="mt-7 divide-y divide-line border-y border-line">
            {project.highlights.map((highlight, index) => (
              <li key={highlight.title} className="grid grid-cols-[2rem_1fr] gap-2 py-3.5">
                <span className="mt-0.5 font-mono text-[10px] tracking-[0.14em] text-accent-strong">
                  0{index + 1}
                </span>
                <span>
                  <span className="block text-sm font-semibold tracking-[-0.005em] text-ink">
                    {highlight.title}
                  </span>
                  <span className="mt-0.5 block text-[13px] leading-[1.65] text-muted">
                    {highlight.description}
                  </span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-auto pt-6">
            <div className="flex flex-wrap items-center gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line px-3 py-1 text-[11.5px] font-medium text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>

            {project.links && project.links.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-swipe text-sm font-semibold text-ink"
                  >
                    {link.label}
                    <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function Work() {
  const featured = getFeaturedProject();
  const secondary = getSecondaryProjects();

  return (
    <section id="work" aria-labelledby="work-heading" className="section-shell">
      <div className="container-editorial">
        <SectionHeading
          id="work"
          index={workCopy.index}
          eyebrow={workCopy.eyebrow}
          title={
            <>
              Selected <em className="display-italic text-accent">work.</em>
            </>
          }
          description={workCopy.description}
        />

        {featured && (
          <Reveal>
            <FeaturedProject project={featured} />
          </Reveal>
        )}

        <div className={`mt-6 grid gap-6 ${secondary.length > 0 ? "lg:grid-cols-2" : ""}`}>
          {secondary.map((project, index) => (
            <Reveal key={project.slug} className="h-full" delay={index * 90}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
          <Reveal className="h-full" delay={secondary.length * 90}>
            <ProjectPlaceholder />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
