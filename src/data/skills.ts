export type SkillCategoryIcon =
  | "server"
  | "layout"
  | "smartphone"
  | "cloud"
  | "database"
  | "sparkles";

export type SkillCategory = {
  id: string;
  name: string;
  description: string;
  icon: SkillCategoryIcon;
  skills: string[];
};

export const expertiseCopy = {
  eyebrow: "Technical Expertise",
  index: "03",
  description:
    "Depth where it matters, range when a product needs it. No percentages — just tools I've built with and the disciplines behind them.",
} as const;

export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    name: "Backend",
    description: "Services, APIs, and business logic built to hold up.",
    icon: "server",
    skills: ["Java", "Spring Boot", "NestJS", "Node.js", "TypeScript"],
  },
  {
    id: "frontend",
    name: "Frontend",
    description: "Interfaces that feel fast, clear, and considered.",
    icon: "layout",
    skills: ["React", "Next.js", "Vite", "Tailwind CSS", "Redux"],
  },
  {
    id: "mobile",
    name: "Mobile",
    description: "Cross-platform experiences from a single codebase.",
    icon: "smartphone",
    skills: ["Flutter"],
  },
  {
    id: "cloud",
    name: "Cloud & Infrastructure",
    description: "Deploying, scaling, and operating software in production.",
    icon: "cloud",
    skills: ["Google Cloud Platform", "AWS", "Docker", "Kubernetes", "Jenkins", "Nginx"],
  },
  {
    id: "data",
    name: "Databases & Messaging",
    description: "Choosing the right store for the shape of the data.",
    icon: "database",
    skills: ["PostgreSQL", "MongoDB", "Redis", "InfluxDB", "Neo4j"],
  },
  {
    id: "ai-architecture",
    name: "AI & Architecture",
    description: "Applying AI with structure, boundaries, and intent.",
    icon: "sparkles",
    skills: [
      "LLM integrations",
      "AI product development",
      "Retrieval and knowledge systems",
      "Domain-Driven Design",
      "Clean Architecture",
      "Hexagonal Architecture",
    ],
  },
];
