import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Logo } from "@/components/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { navLinks } from "@/data/navigation";
import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line pb-10 pt-14 lg:pb-12 lg:pt-16">
      <div className="container-editorial">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6 lg:col-span-5">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              Software engineer, AI product builder, and entrepreneur — turning complex problems into
              useful technology.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="eyebrow text-muted">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink/80 transition-colors duration-200 hover:text-accent-strong"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="eyebrow text-muted">Elsewhere</h2>
            <SocialLinks className="mt-4 flex-col items-start gap-2.5" />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed text-muted">
            © {year} {profile.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              Built with Next.js · Deployed on GitHub Pages
            </p>
            <Link
              href="/#top"
              className="link-swipe text-xs font-semibold text-ink"
              aria-label="Back to top"
            >
              Back to top
              <ArrowUp aria-hidden="true" size={13} strokeWidth={2} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
