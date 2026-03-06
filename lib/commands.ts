import { projects, projectsBySlug } from "@/data/projects";
import { navItems, sectionPaths, themes } from "@/data/site";
import { CommandResult, SectionId, ThemeName } from "@/lib/types";

type CommandAction =
  | { type: "navigate"; href: string; section: SectionId }
  | { type: "openProject"; slug: string }
  | { type: "theme"; theme: ThemeName }
  | { type: "clear" }
  | { type: "inspect"; enabled: boolean }
  | { type: "none" };

export type ParsedCommand = {
  result: CommandResult;
  action: CommandAction;
};

const helpLines = [
  "help                       list available commands",
  "ls                         list mounted sections",
  "ls /projects               list project directories",
  "cd projects                move to a workspace",
  "cat about                  print section summary",
  "open tinyos                open a project detail page",
  "view resume                jump to resume workspace",
  "contact                    open contact workspace",
  "inspect on|off             toggle metadata panel",
  "theme phosphor|amber|ice   switch terminal palette",
  "clear                      reset terminal output",
];

export const commandCatalog = [
  "help",
  "ls",
  "ls /projects",
  "cd home",
  "cd about",
  "cd projects",
  "cd resume",
  "cd contact",
  "cat about",
  "cat resume",
  "view resume",
  "contact",
  "inspect on",
  "inspect off",
  "theme phosphor",
  "theme amber",
  "theme ice",
  "clear",
  ...projects.map((project) => `open ${project.slug}`),
];

export function getCommandSuggestions(input: string) {
  const query = input.trim().toLowerCase();

  if (!query) {
    return commandCatalog.slice(0, 8);
  }

  const startsWith = commandCatalog.filter((command) => command.startsWith(query));
  if (startsWith.length > 0) {
    return startsWith.slice(0, 6);
  }

  return commandCatalog.filter((command) => command.includes(query)).slice(0, 6);
}

export function executeCommand(rawInput: string): ParsedCommand {
  const input = rawInput.trim();

  if (!input) {
    return {
      result: { command: rawInput, lines: [""] },
      action: { type: "none" },
    };
  }

  const [base, ...rest] = input.split(/\s+/);
  const command = base.toLowerCase();
  const arg = rest.join(" ").toLowerCase();

  switch (command) {
    case "help":
      return { result: { command: input, lines: helpLines }, action: { type: "none" } };
    case "ls":
      if (arg === "/projects" || arg === "projects") {
        return {
          result: {
            command: input,
            lines: projects.map((project) => `${project.slug.padEnd(14, " ")} ${project.shortDescription}`),
          },
          action: { type: "navigate", href: "/projects", section: "projects" },
        };
      }

      return {
        result: {
          command: input,
          lines: navItems.map((item) => `${item.path.padEnd(20, " ")} ${item.description}`),
        },
        action: { type: "none" },
      };
    case "cd": {
      const target = navItems.find(
        (item) => item.id === arg || item.label === arg || item.path.toLowerCase() === arg,
      );

      if (!target) {
        return {
          result: { command: input, lines: [`cd: ${arg || "."}: no such workspace`] },
          action: { type: "none" },
        };
      }

      return {
        result: { command: input, lines: [`mounted ${target.path}`] },
        action: { type: "navigate", href: routeForSection(target.id), section: target.id },
      };
    }
    case "cat":
      if (arg === "about" || arg === "profile") {
        return {
          result: {
            command: input,
            lines: [
              "Systems engineer focused on kernels, infrastructure, embedded tooling, and ML runtime plumbing.",
              "Working style: trace-driven, performance-sensitive, operationally honest.",
            ],
          },
          action: { type: "navigate", href: "/about", section: "about" },
        };
      }

      if (arg === "resume") {
        return {
          result: { command: input, lines: ["opening operator record"] },
          action: { type: "navigate", href: "/resume", section: "resume" },
        };
      }

      return {
        result: { command: input, lines: [`cat: ${arg}: unsupported target`] },
        action: { type: "none" },
      };
    case "open":
      if (!arg) {
        return {
          result: { command: input, lines: ["open: missing target"] },
          action: { type: "none" },
        };
      }

      if (arg === "resume") {
        return {
          result: { command: input, lines: ["opening resume workspace"] },
          action: { type: "navigate", href: "/resume", section: "resume" },
        };
      }

      if (projectsBySlug[arg]) {
        return {
          result: { command: input, lines: [`launching /projects/${arg}`] },
          action: { type: "openProject", slug: arg },
        };
      }

      return {
        result: { command: input, lines: [`open: ${arg}: executable not found`] },
        action: { type: "none" },
      };
    case "view":
      if (arg === "resume") {
        return {
          result: { command: input, lines: ["opening resume workspace"] },
          action: { type: "navigate", href: "/resume", section: "resume" },
        };
      }

      return {
        result: { command: input, lines: [`view: ${arg}: no renderer`] },
        action: { type: "none" },
      };
    case "contact":
      return {
        result: { command: input, lines: ["routing to /links/contact"] },
        action: { type: "navigate", href: "/contact", section: "contact" },
      };
    case "theme": {
      const theme = themes.find((item) => item.id === arg)?.id;

      if (!theme) {
        return {
          result: { command: input, lines: [`theme: ${arg}: expected phosphor | amber | ice`] },
          action: { type: "none" },
        };
      }

      return {
        result: { command: input, lines: [`palette switched to ${theme}`] },
        action: { type: "theme", theme },
      };
    }
    case "inspect":
      if (arg === "on" || arg === "off") {
        return {
          result: { command: input, lines: [`inspect mode ${arg}`] },
          action: { type: "inspect", enabled: arg === "on" },
        };
      }

      return {
        result: { command: input, lines: ["inspect: expected on | off"] },
        action: { type: "none" },
      };
    case "clear":
      return {
        result: { command: input, lines: ["terminal buffer cleared"] },
        action: { type: "clear" },
      };
    default:
      return {
        result: { command: input, lines: [`${command}: command not found`, "type `help` for available commands"] },
        action: { type: "none" },
      };
  }
}

function routeForSection(section: SectionId) {
  switch (section) {
    case "home":
      return "/";
    case "about":
      return "/about";
    case "projects":
      return "/projects";
    case "resume":
      return "/resume";
    case "contact":
      return "/contact";
  }
}

export function pathForSection(section: SectionId) {
  return sectionPaths[section];
}
