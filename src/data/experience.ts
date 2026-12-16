export type ExperienceRole = {
  id: string;
  company: string;
  title: string;
  /** Display strings, for example "Jan 2024" or "2022". Keep dates accurate. */
  start: string;
  /** Use "Present" for a current role. */
  end: string;
  summary: string;
  highlights: string[];
};

export type CareerChapter = {
  id: string;
  kicker: string;
  title: string;
  description: string;
  highlights: string[];
};

export type Capability = {
  title: string;
  description: string;
};

/**
 * Add real roles here when you want employer names, job titles, and dates shown.
 * They render at the top of the Experience timeline, followed by the career chapters below.
 *
 * Example:
 * {
 *   id: "role-1",
 *   company: "Company name",
 *   title: "Senior Software Engineer",
 *   start: "2023",
 *   end: "Present",
 *   summary: "One or two sentences about the scope of the role.",
 *   highlights: ["A concrete responsibility or outcome", "Another one"],
 * }
 */
export const roles: ExperienceRole[] = [];

/**
 * A verifiable narrative of the career so far, based only on the details supplied
 * for this portfolio. No employers, titles, or dates are invented.
 */
export const careerChapters: CareerChapter[] = [
  {
    id: "foundation",
    kicker: "Foundation",
    title: "Software engineering",
    description:
      "Around six years spent building software across the stack — from user-facing applications and APIs to the backend and cloud infrastructure underneath them.",
    highlights: [
      "Full-stack application development",
      "Backend and distributed system design",
      "Cloud infrastructure and deployment",
    ],
  },
  {
    id: "craft",
    kicker: "Craft",
    title: "Technical leadership",
    description:
      "Working beyond the ticket: bringing clarity to ambiguous problems, guiding technical decisions, and keeping engineering aligned with the people it serves.",
    highlights: [
      "Technical guidance and stakeholder collaboration",
      "Engineering decision-making across product and architecture",
      "AI-powered application development",
    ],
  },
  {
    id: "next-chapter",
    kicker: "Next chapter",
    title: "Building products",
    description:
      "Moving closer to the problem and the outcome — currently building Pulsy, an AI-powered email processing and business automation platform, as founder and product builder.",
    highlights: [
      "Founder · Product Builder at Pulsy",
      "Configurable, AI-driven workflow design",
      "From product idea and architecture to a usable platform",
    ],
  },
];

export const capabilities: Capability[] = [
  {
    title: "Full-stack development",
    description: "Coherent products across frontend, APIs, and data.",
  },
  {
    title: "Backend & distributed systems",
    description: "Services designed for clarity, reliability, and change.",
  },
  {
    title: "Cloud & deployment",
    description: "Practical infrastructure that gets software into production.",
  },
  {
    title: "AI-powered applications",
    description: "LLM integrations applied to real workflows and business context.",
  },
  {
    title: "Technical guidance",
    description: "Clear decisions, useful direction, and collaboration with stakeholders.",
  },
  {
    title: "Product engineering",
    description: "Trade-offs and priorities shaped by the problem being solved.",
  },
];
