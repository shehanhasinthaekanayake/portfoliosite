"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { navLinks } from "@/data/navigation";

export function Header() {
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const open = openPath === pathname;

  const closeMenu = () => setOpenPath(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const solid = scrolled || open || pathname !== "/";
  const mobileLinks = navLinks.filter((link) => link.href !== "/#contact");

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        solid
          ? "border-line bg-canvas/88 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="container-editorial flex h-[72px] items-center justify-between gap-4">
        <Logo onNavigate={open ? closeMenu : undefined} />

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {mobileLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-muted transition-colors duration-200 hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <Link href="/#contact" className="btn btn-primary btn-sm hidden md:inline-flex">
            Get in touch
            <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2} className="btn-icon" />
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpenPath(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors duration-300 hover:border-ink hover:bg-elevated lg:hidden"
          >
            {open ? <X aria-hidden="true" size={18} strokeWidth={1.8} /> : <Menu aria-hidden="true" size={18} strokeWidth={1.8} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="absolute inset-x-0 top-full border-b border-line bg-canvas shadow-[0_24px_48px_-24px_rgba(0,0,0,0.25)] lg:hidden"
        >
          <nav aria-label="Mobile" className="container-editorial py-5">
            <ul className="divide-y divide-line">
              {mobileLinks.map((link, index) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="flex items-baseline justify-between py-3.5"
                  >
                    <span className="font-display text-[1.85rem] leading-none tracking-[-0.01em] text-ink">
                      {link.label}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-muted">
                      0{index + 1}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/#contact"
              onClick={closeMenu}
              className="btn btn-primary mt-5 w-full"
            >
              Get in touch
              <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2} className="btn-icon" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
