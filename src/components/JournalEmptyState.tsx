import { PenLine } from "lucide-react";
import { writingCopy } from "@/data/navigation";

export function JournalEmptyState() {
  return (
    <div className="mt-12 overflow-hidden rounded-[2rem] border border-line bg-elevated">
      <div className="grid lg:grid-cols-12">
        <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-canvas text-accent">
              <PenLine aria-hidden="true" size={18} strokeWidth={1.7} />
            </span>
            <span className="eyebrow text-muted">Journal · No published notes yet</span>
          </div>

          <h2 className="mt-7 max-w-lg text-balance font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] tracking-[-0.02em] text-ink">
            {writingCopy.emptyTitle}
          </h2>
          <p className="mt-4 max-w-lg text-pretty text-[15px] leading-[1.8] text-muted">
            {writingCopy.emptyDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5">
            <span className="eyebrow text-muted">Topics</span>
            <ul className="flex flex-wrap items-center gap-x-3 gap-y-2">
              {writingCopy.topics.map((topic, index) => (
                <li key={topic} className="flex items-center gap-3">
                  <span className="text-[13px] font-medium text-ink/85">{topic}</span>
                  {index < writingCopy.topics.length - 1 && (
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-line-strong" />
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative hidden items-center justify-center border-l border-line bg-surface/60 lg:col-span-5 lg:flex"
        >
          <div className="blueprint-grid absolute inset-0 opacity-60" />
          <div className="relative w-[68%] max-w-[17rem] -rotate-3 rounded-[1.15rem] border border-line bg-canvas p-6 shadow-[0_32px_64px_-38px_rgba(0,0,0,0.35)]">
            <div className="flex items-center justify-between">
              <span className="eyebrow text-[9px] text-muted">Draft · 001</span>
              <PenLine size={14} strokeWidth={1.7} className="text-accent" />
            </div>
            <div className="mt-6 space-y-3">
              <div className="h-2 w-4/5 rounded-full bg-ink/85" />
              <div className="h-2 w-full rounded-full bg-line-strong" />
              <div className="h-2 w-11/12 rounded-full bg-line-strong" />
              <div className="h-2 w-2/3 rounded-full bg-line" />
              <div className="h-2 w-3/4 rounded-full bg-line" />
            </div>
            <div className="mt-7 flex items-center justify-between border-t border-line pt-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                Awaiting first entry
              </span>
              <span className="h-2 w-2 animate-blink rounded-full bg-accent" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
