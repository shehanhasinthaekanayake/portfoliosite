export type NavLink = {
  label: string;
  href: string;
};

export const navLinks: NavLink[] = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Expertise", href: "/#expertise" },
  { label: "Writing", href: "/#writing" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export const writingCopy = {
  eyebrow: "Writing",
  index: "04",
  description:
    "Essays on engineering, AI products, and the realities of building a company — published whenever there's something worth saying.",
  emptyTitle: "The first note is still being written.",
  emptyDescription:
    "No articles have been published yet. New essays will appear here as soon as they land in the journal.",
  topics: ["AI products", "Engineering", "Startups", "Lessons learned"],
  archiveTitle: "The Journal",
  archiveDescription:
    "Long-form notes on software, applied AI, products, and the path from engineer to founder.",
  backToHome: "Back to home",
  readArticle: "Read article",
  readingTime: "min read",
} as const;
