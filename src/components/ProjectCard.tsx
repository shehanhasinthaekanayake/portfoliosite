import { ArrowUpRight, Plus } from "lucide-react";
import { AssetImage } from "@/components/ui/AssetImage";
import type { Project } from "@/data/projects";
import { workCopy } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card-surface group flex h-full flex-col overflow-hidden rounded-[1.75rem] transition-colors duration-300 hover:border-line-strong">
      {project.image ? (
        <div className="overflow-hidden border-b border-line">
          <AssetImage
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
        </div>
      ) : (
        <div className="flex h-32 items-center justify-center border-b border-line bg-surface">
          <span className="font-display text-6xl italic leading-none text-muted">
            {project.name.charAt(0)}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="eyebrow text-accent-strong">{project.role}</span>
          <span className="eyebrow text-muted">{project.name}</span>
        </div>

        <h3 className="mt-4 font-display text-[2.4rem] leading-none tracking-[-0.02em] text-ink">
          {project.name}
        </h3>
        <p className="mt-3 text-[15px] font-medium leading-snug text-ink/90">{project.tagline}</p>
        <p className="mt-3 text-sm leading-[1.75] text-muted">{project.summary}</p>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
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
    </article>
  );
}

export function ProjectPlaceholder() {
  return (
    <div className="flex h-full min-h-[15rem] flex-col justify-between rounded-[1.75rem] border border-dashed border-line-strong p-6 sm:p-7">
      <div className="flex items-center justify-between gap-4">
        <span className="eyebrow text-muted">{workCopy.placeholder.label}</span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted">
          <Plus aria-hidden="true" size={15} strokeWidth={1.8} />
        </span>
      </div>
      <div className="mt-8">
        <h3 className="font-display text-[2rem] leading-[1.05] tracking-[-0.015em] text-ink sm:text-[2.35rem]">
          {workCopy.placeholder.title}
        </h3>
        <p className="mt-2.5 max-w-md text-sm leading-[1.75] text-muted">
          {workCopy.placeholder.description}
        </p>
      </div>
    </div>
  );
}
