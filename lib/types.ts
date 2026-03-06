export type ProjectCategory =
  | "systems"
  | "embedded"
  | "infrastructure"
  | "ml-systems"
  | "research"
  | "hackathon"
  | "full-stack"
  | "game-development";

export type ProjectStatus = "active" | "shipped" | "research" | "archived";

export type ProjectLink = {
  label: string;
  url: string;
};

export type ProjectMetric = {
  label: string;
  value: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
};

export type Project = {
  title: string;
  slug: string;
  shortDescription: string;
  longDescription: string;
  techStack: string[];
  tags: string[];
  category: ProjectCategory;
  date: string;
  status: ProjectStatus;
  githubUrl: string;
  linkedinUrl: string;
  demoUrl?: string;
  featuredImage: ProjectImage;
  galleryImages: ProjectImage[];
  highlights: string[];
  metrics: ProjectMetric[];
  architectureNotes: string[];
  problem: string;
  implementation: string[];
  challenges: string[];
  outcomes: string[];
  links: ProjectLink[];
};

export type ResumeExperience = {
  company: string;
  role: string;
  date: string;
  location: string;
  bullets: string[];
};

export type ResumeProject = {
  name: string;
  stack: string;
  date: string;
  bullets: string[];
};

export type ResumeData = {
  summary: string;
  education: {
    school: string;
    degree: string;
    location: string;
    graduation: string;
    gpa: string;
    coursework: string[];
  };
  skills: Array<{ label: string; items: string[] }>;
  experience: ResumeExperience[];
  projects: ResumeProject[];
  activities: string[];
};

export type CommandResult = {
  command: string;
  lines: string[];
};

export type ThemeName = "phosphor" | "amber" | "ice";

export type SectionId = "home" | "about" | "projects" | "resume" | "contact";
