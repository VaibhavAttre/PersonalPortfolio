import { SectionId, ThemeName } from "@/lib/types";

export const siteMeta = {
  name: "Vaibhav Attre",
  role: "systems & ML infra engineer // kernels, inference, full-stack systems",
  promptUser: "vaibhav",
  promptHost: "workstation",
  homePath: "/home/vaibhav",
  email: "vaibhav.attre@gmail.com",
  location: "Redmond, WA",
  github: "https://github.com/VaibhavAttre",
  linkedin: "https://www.linkedin.com/in/vaibhav-attre-89005024a/",
};

export const sectionPaths: Record<SectionId, string> = {
  home: "/home/vaibhav",
  about: "/about/profile",
  projects: "/projects",
  resume: "/resume",
  contact: "/links/contact",
};

export const navItems: Array<{ id: SectionId; label: string; path: string; description: string }> = [
  { id: "home", label: "workspace", path: "/home/vaibhav", description: "machine overview" },
  { id: "about", label: "profile", path: "/about/profile", description: "system config + bio" },
  { id: "projects", label: "projects", path: "/projects", description: "mounted modules" },
  { id: "resume", label: "resume", path: "/resume", description: "operator record" },
  { id: "contact", label: "contact", path: "/links/contact", description: "network endpoints" },
];

export const themes: Array<{ id: ThemeName; label: string; accent: string }> = [
  { id: "phosphor", label: "phosphor", accent: "green/blue CRT" },
  { id: "amber", label: "amber", accent: "amber terminal" },
  { id: "ice", label: "ice", accent: "cold workstation" },
];

export const bootLines = [
  "[  0.000] POST: workstation bus scan complete",
  "[  0.013] memctl: 64 GiB addressable, ECC nominal",
  "[  0.029] sched: run queue initialized",
  "[  0.041] fs: mounting /home/vaibhav",
  "[  0.068] net: link up on loopback and uplink0",
  "[  0.091] ui: terminal compositor ready",
  "[  0.112] session: entering interactive workspace",
];

