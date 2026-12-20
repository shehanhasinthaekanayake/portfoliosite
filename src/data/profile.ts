export type SocialKind = "github" | "linkedin" | "email";

export type SocialLink = {
  kind: SocialKind;
  label: string;
  handle: string;
  /** Leave empty to hide a link until the profile URL is ready. */
  url: string;
};

export const profile = {
  name: "Shehan Hasintha Ekanayake",
  shortName: "Shehan Ekanayake",
  firstName: "Shehan",
  description:
    "I'm a software engineer and entrepreneur interested in building AI-powered products, solving complex engineering problems, and turning ideas into useful technology.",
  labels: ["Senior Software Engineer", "AI Product Builder", "Entrepreneur"] as const,
  email: "shehan.hasintha.ekanayake@gmail.com",
  githubAccounts: [
    { handle: "@SHEHANhasintha", url: "https://github.com/SHEHANhasintha" },
    { handle: "@shehanhasinthaekanayake", url: "https://github.com/shehanhasinthaekanayake" },
    { handle: "@Shehan-develop", url: "https://github.com/Shehan-develop" },
  ] as const,
  /** Add your LinkedIn profile URL (for example "https://www.linkedin.com/in/your-handle") to show it across the site. */
  linkedinUrl: "",
  linkedinHandle: "",
} as const;

export const heroCopy = {
  primaryCta: { label: "Explore my work", href: "/#work" },
  secondaryCta: { label: "Get in touch", href: "/#contact" },
  socialHeading: "Elsewhere",
} as const;

export function getSocialLinks(): SocialLink[] {
  const links: SocialLink[] = [];

  if (profile.linkedinUrl) {
    links.push({
      kind: "linkedin",
      label: "LinkedIn",
      handle: profile.linkedinHandle || "LinkedIn",
      url: profile.linkedinUrl,
    });
  }

  for (const account of profile.githubAccounts) {
    links.push({
      kind: "github",
      label: "GitHub",
      handle: account.handle,
      url: account.url,
    });
  }

  links.push({
    kind: "email",
    label: "Email",
    handle: profile.email,
    url: `mailto:${profile.email}`,
  });

  return links;
}

export const approachCopy = {
  eyebrow: "Approach",
  statement:
    "I like the space between a rough idea and a system people can depend on.",
  paragraphs: [
    "My work sits where engineering and product meet. I enjoy understanding the real problem first, designing the architecture underneath it, and then shipping something people can actually use.",
    "That means thinking in systems, staying close to the people who will live with the result, and caring as much about the last mile of the experience as the first line of code.",
  ],
  principles: [
    {
      title: "Systems over shortcuts",
      description: "Build the foundation that lets a product keep moving after launch.",
    },
    {
      title: "Useful over impressive",
      description: "Technology earns its place by solving a problem someone actually has.",
    },
    {
      title: "Curiosity as a method",
      description: "Ask better questions, learn the domain, and stay open to a simpler answer.",
    },
  ],
} as const;

export const aboutCopy = {
  eyebrow: "About",
  index: "05",
  description:
    "The longer version — what I care about, where I'm heading, and why I build.",
  lead: "I'm Shehan — a software engineer and entrepreneur who enjoys the whole arc of a product: the messy problem, the system underneath it, and the moment it becomes genuinely useful to someone.",
  paragraphs: [
    "Software engineering has been my craft for around six years. I've worked across full-stack applications, backend and distributed systems, cloud infrastructure, and AI-powered products. The longer I spent building, the more I found myself drawn to the questions around the code: what should exist, who is it for, and what would make it matter?",
    "That curiosity led me toward product building. I'm currently building Pulsy, an AI-powered platform that turns business email into structured, actionable data. It sits exactly where I want to work: applied AI, real operational friction, and engineering decisions that shape the product.",
    "I'm interested in AI and emerging technologies not as a trend, but as a new set of building blocks for solving old, stubborn problems. My long-term ambition is to build technology companies — starting with products that earn their place by being useful.",
    "I believe the best engineering starts with a real problem, stays close to the people who have it, and never loses sight of the experience on the other side of the system. That's the standard I try to build to.",
  ],
  now: [
    { label: "Building", value: "Pulsy — AI-powered email processing and business automation." },
    { label: "Exploring", value: "Applied AI, retrieval systems, and knowledge-driven products." },
    { label: "Working toward", value: "Building technology companies around real problems." },
  ],
  quote: "Real problems are the best roadmap.",
} as const;

export const contactCopy = {
  eyebrow: "Contact",
  title: "Have a problem worth solving?",
  accent: "Let's talk.",
  description:
    "Whether it's a product idea, an engineering challenge, or a conversation worth having, my inbox is open.",
  emailLabel: "Email me",
  copyLabel: "Copy email",
  copiedLabel: "Copied",
  copyErrorMessage: "Copy failed — select the address above",
  index: "06",
} as const;

export const careerCopy = {
  eyebrow: "Experience",
  index: "02",
  description:
    "Full-stack engineering, distributed systems, cloud, and AI — with a steady move toward building products end to end.",
  tenureValue: "≈ 6",
  tenureUnit: "years of software engineering",
  tenureNote:
    "The through-line: understand the problem deeply, design deliberately, and stay accountable to the outcome.",
  capabilitiesTitle: "What I bring",
} as const;
