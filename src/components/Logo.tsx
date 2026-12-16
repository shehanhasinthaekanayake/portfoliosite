import Link from "next/link";

export function Logo({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      aria-label="Shehan Ekanayake — home"
      className="group inline-flex items-center gap-3 rounded-md"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-ink transition-transform duration-500 ease-out group-hover:-rotate-6">
        <svg viewBox="0 0 64 64" width="40" height="40" aria-hidden="true" className="h-10 w-10">
          <path
            d="M21 43.5C27.5 50.5 43.5 49 43.5 38.5C43.5 28 21.5 29 21.5 19"
            fill="none"
            style={{ stroke: "var(--accent)" }}
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <circle cx="45.5" cy="19.5" r="4.25" style={{ fill: "var(--bg)" }} />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.45rem] leading-none tracking-[-0.01em] text-ink">
          Shehan Ekanayake
        </span>
        <span className="eyebrow mt-1 text-[9px] text-muted">Engineer · Builder</span>
      </span>
    </Link>
  );
}
