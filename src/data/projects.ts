export type ProjectImage = {
  /** Public-folder path, for example "/images/projects/pulsy-preview.svg". */
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectHighlight = {
  title: string;
  description: string;
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  role: string;
  /** Set to true for the large feature card. Keep one project featured at a time. */
  featured: boolean;
  summary: string;
  highlights: ProjectHighlight[];
  tags: string[];
  image?: ProjectImage;
  links?: ProjectLink[];
};

export const workCopy = {
  eyebrow: "Selected Work",
  index: "01",
  description:
    "A closer look at products and systems I'm building — starting with Pulsy.",
  featuredLabel: "Featured project",
  placeholder: {
    label: "Next case study",
    title: "More work, as it ships.",
    description:
      "Only real projects make this page. New case studies will appear here as they launch.",
  },
} as const;

export const projects: Project[] = [
  {
    slug: "pulsy",
    name: "Pulsy",
    tagline: "AI-powered email processing and business automation.",
    role: "Founder · Product Builder",
    featured: true,
    summary:
      "Pulsy turns incoming business emails and attachments into structured data. Configurable extraction workflows use AI to understand each message and its business context, helping automate the processes that usually depend on manual reading, sorting, and re-keying.",
    highlights: [
      {
        title: "Reads the inbox",
        description: "Takes in incoming business emails together with their attachments.",
      },
      {
        title: "Understands the context",
        description: "Uses AI to interpret message content and business context.",
      },
      {
        title: "Extracts structured data",
        description: "Turns unstructured email into usable data through configurable workflows.",
      },
      {
        title: "Automates the process",
        description: "Helps automate business processes that run through email.",
      },
    ],
    tags: ["AI", "Email automation", "Workflow platform", "Product"],
    image: {
      src: "/images/projects/pulsy-preview.svg",
      alt: "Concept visual for Pulsy showing an incoming email with an attachment moving through an AI understanding step into a structured data card.",
      width: 1200,
      height: 900,
    },
    links: [],
  },
];

export function getFeaturedProject(): Project | undefined {
  return projects.find((project) => project.featured) ?? projects[0];
}

export function getSecondaryProjects(): Project[] {
  const featured = getFeaturedProject();
  return projects.filter((project) => project !== featured);
}
