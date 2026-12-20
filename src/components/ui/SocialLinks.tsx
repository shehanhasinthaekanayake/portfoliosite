import { Mail } from "lucide-react";
import { getSocialLinks, type SocialKind } from "@/data/profile";

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true" className="shrink-0">
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.18c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true" className="shrink-0">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function SocialIcon({ kind }: { kind: SocialKind }) {
  if (kind === "github") return <GithubIcon />;
  if (kind === "linkedin") return <LinkedinIcon />;
  return <Mail aria-hidden="true" size={15} strokeWidth={1.8} className="shrink-0" />;
}

type SocialLinksProps = {
  tone?: "default" | "inverse";
  showHandle?: boolean;
  includeEmail?: boolean;
  className?: string;
};

export function SocialLinks({
  tone = "default",
  showHandle = false,
  includeEmail = true,
  className = "",
}: SocialLinksProps) {
  const links = getSocialLinks().filter((link) => includeEmail || link.kind !== "email");
  const linkColor =
    tone === "inverse"
      ? "text-inverse-muted hover:text-inverse-ink"
      : "text-muted hover:text-ink";

  return (
    <ul className={`flex flex-wrap items-center gap-x-5 gap-y-2.5 ${className}`}>
      {links.map((link) => {
        const isExternal = link.kind !== "email";

        return (
          <li key={link.url}>
            <a
              href={link.url}
              {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`link-swipe text-[13.5px] font-medium transition-colors duration-300 ${linkColor}`}
            >
              <SocialIcon kind={link.kind} />
              <span>
                {link.label}
                {link.kind === "github" && link.handle && (
                  <span className="font-normal opacity-70"> {link.handle}</span>
                )}
              </span>
              {showHandle && link.kind !== "github" && link.handle && (
                <span className="hidden text-[12px] font-normal opacity-70 sm:inline">{link.handle}</span>
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
