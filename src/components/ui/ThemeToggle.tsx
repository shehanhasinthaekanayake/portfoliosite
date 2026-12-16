"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle({ className = "" }: { className?: string }) {
  function toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    root.style.colorScheme = next;
    try {
      window.localStorage.setItem("theme", next);
    } catch {
      // Storage can be unavailable in private or restricted browsing contexts.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-canvas/50 text-ink transition-colors duration-300 hover:border-ink hover:bg-elevated ${className}`}
    >
      <Sun aria-hidden="true" size={16} strokeWidth={1.8} className="hidden dark:block" />
      <Moon aria-hidden="true" size={16} strokeWidth={1.8} className="dark:hidden" />
    </button>
  );
}
