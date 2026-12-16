import {
  Cloud,
  Database,
  LayoutTemplate,
  Server,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { expertiseCopy, skillCategories, type SkillCategoryIcon } from "@/data/skills";

const categoryIcons: Record<SkillCategoryIcon, LucideIcon> = {
  server: Server,
  layout: LayoutTemplate,
  smartphone: Smartphone,
  cloud: Cloud,
  database: Database,
  sparkles: Sparkles,
};

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-heading" className="section-shell">
      <div className="container-editorial">
        <SectionHeading
          id="expertise"
          index={expertiseCopy.index}
          eyebrow={expertiseCopy.eyebrow}
          title={
            <>
              A stack chosen for the <em className="display-italic text-accent">problem.</em>
            </>
          }
          description={expertiseCopy.description}
        />

        <Reveal>
          <div className="border-t border-line">
            {skillCategories.map((category, index) => {
              const Icon = categoryIcons[category.icon];

              return (
                <div
                  key={category.id}
                  className="group grid gap-4 border-b border-line py-7 transition-colors duration-300 hover:bg-elevated/60 sm:rounded-2xl sm:px-4 lg:grid-cols-12 lg:items-start lg:gap-8 lg:px-5 lg:py-8"
                >
                  <div className="flex items-start gap-3.5 lg:col-span-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-elevated text-ink transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                      <Icon aria-hidden="true" size={17} strokeWidth={1.7} />
                    </span>
                    <div>
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-[10px] tracking-[0.14em] text-muted">
                          0{index + 1}
                        </span>
                        <h3 className="text-[17px] font-semibold tracking-[-0.012em] text-ink">
                          {category.name}
                        </h3>
                      </div>
                      <p className="mt-1 text-[13px] leading-[1.6] text-muted">{category.description}</p>
                    </div>
                  </div>

                  <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 pl-[3.4rem] lg:col-span-8 lg:justify-end lg:pl-0 lg:pt-2.5">
                    {category.skills.map((skill, skillIndex) => (
                      <li key={skill} className="flex items-center gap-3">
                        <span className="text-[14px] font-medium leading-snug text-ink/90">{skill}</span>
                        {skillIndex < category.skills.length - 1 && (
                          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-line-strong" />
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
