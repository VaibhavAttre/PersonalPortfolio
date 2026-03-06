"use client";

import {
  PropsWithChildren,
  RefObject,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";

import { executeCommand, pathForSection } from "@/lib/commands";
import { clampHistoryIndex } from "@/lib/utils";
import { CommandResult, SectionId, ThemeName } from "@/lib/types";

type WorkstationContextValue = {
  currentSection: SectionId;
  currentPath: string;
  promptPath: string;
  inspectMode: boolean;
  theme: ThemeName;
  terminalHistory: CommandResult[];
  bootVisible: boolean;
  skipBoot: () => void;
  runCommand: (command: string) => void;
  commandHistory: string[];
  moveHistoryCursor: (direction: "up" | "down") => string;
  terminalRef: RefObject<HTMLInputElement | null>;
  focusTerminal: () => void;
};

const WorkstationContext = createContext<WorkstationContextValue | null>(null);
const bootStorageKey = "vaibhav-workstation-booted";

function sectionFromPathname(pathname: string): SectionId {
  if (pathname.startsWith("/projects")) return "projects";
  if (pathname.startsWith("/about")) return "about";
  if (pathname.startsWith("/resume")) return "resume";
  if (pathname.startsWith("/contact")) return "contact";
  return "home";
}

function displayPath(pathname: string, section: SectionId) {
  if (pathname === "/") {
    return pathForSection("home");
  }

  if (
    pathname.startsWith("/projects/") ||
    pathname.startsWith("/contact") ||
    pathname.startsWith("/resume") ||
    pathname.startsWith("/about")
  ) {
    return pathname === "/contact" ? pathForSection("contact") : pathname === "/about" ? pathForSection("about") : pathname;
  }

  return pathForSection(section);
}

function promptPathFromPath(path: string) {
  if (path === "/home/vaibhav") {
    return "~";
  }

  if (path.startsWith("/home/vaibhav/")) {
    return `~/${path.slice("/home/vaibhav/".length)}`;
  }

  return path;
}

export function WorkstationProvider({ children }: PropsWithChildren) {
  const pathname = usePathname();
  const router = useRouter();
  const currentSection = sectionFromPathname(pathname);
  const currentPath = displayPath(pathname, currentSection);
  const promptPath = promptPathFromPath(currentPath);
  const terminalRef = useRef<HTMLInputElement>(null);
  const lastPathRef = useRef<string | null>(null);
  const [inspectMode, setInspectMode] = useState(false);
  const [theme, setTheme] = useState<ThemeName>("phosphor");
  const [bootVisible, setBootVisible] = useState(true);
  const [terminalHistory, setTerminalHistory] = useState<CommandResult[]>([
    {
      command: "session",
      lines: ["interactive workstation online", "type `help` or press `/` to focus the shell"],
    },
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  useEffect(() => {
    const hasBooted = window.localStorage.getItem(bootStorageKey);
    if (hasBooted === "1") {
      setBootVisible(false);
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (lastPathRef.current === null) {
      lastPathRef.current = currentPath;
      return;
    }

    if (lastPathRef.current !== currentPath) {
      setTerminalHistory((previous) => [
        ...previous,
        {
          command: `cd ${currentPath}`,
          lines: [`workspace mounted ${currentPath}`],
        },
      ]);
      lastPathRef.current = currentPath;
    }
  }, [currentPath]);

  const focusTerminal = useCallback(() => {
    terminalRef.current?.focus();
  }, []);

  const skipBoot = useCallback(() => {
    window.localStorage.setItem(bootStorageKey, "1");
    setBootVisible(false);
    window.setTimeout(() => terminalRef.current?.focus(), 60);
  }, []);

  const runCommand = useCallback(
    (command: string) => {
      const parsed = executeCommand(command);

      if (parsed.action.type === "clear") {
        setTerminalHistory([]);
      } else {
        setTerminalHistory((previous) => [...previous, parsed.result]);
      }

      if (command.trim()) {
        setCommandHistory((previous) => [...previous, command]);
        setHistoryIndex(-1);
      }

      switch (parsed.action.type) {
        case "navigate":
          router.push(parsed.action.href);
          break;
        case "openProject":
          router.push(`/projects/${parsed.action.slug}`);
          break;
        case "theme":
          setTheme(parsed.action.theme);
          break;
        case "inspect":
          setInspectMode(parsed.action.enabled);
          break;
        default:
          break;
      }
    },
    [router],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "/" && document.activeElement !== terminalRef.current) {
        event.preventDefault();
        terminalRef.current?.focus();
      }

      if (event.key === "?") {
        event.preventDefault();
        runCommand("help");
        terminalRef.current?.focus();
      }

      if (event.key === "Escape") {
        setInspectMode(false);
        if (document.activeElement === terminalRef.current) {
          terminalRef.current?.blur();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [runCommand]);

  function moveHistoryCursor(direction: "up" | "down") {
    const nextIndex =
      direction === "up"
        ? clampHistoryIndex(historyIndex === -1 ? commandHistory.length - 1 : historyIndex - 1, commandHistory.length)
        : clampHistoryIndex(historyIndex + 1, commandHistory.length);

    setHistoryIndex(nextIndex);
    return nextIndex === -1 ? "" : commandHistory[nextIndex] ?? "";
  }

  const value = useMemo<WorkstationContextValue>(
    () => ({
      currentSection,
      currentPath,
      promptPath,
      inspectMode,
      theme,
      terminalHistory,
      bootVisible,
      skipBoot,
      runCommand,
      commandHistory,
      moveHistoryCursor,
      terminalRef,
      focusTerminal,
    }),
    [bootVisible, commandHistory, currentPath, currentSection, focusTerminal, inspectMode, promptPath, runCommand, terminalHistory, theme],
  );

  return <WorkstationContext.Provider value={value}>{children}</WorkstationContext.Provider>;
}

export function useWorkstation() {
  const context = useContext(WorkstationContext);
  if (!context) {
    throw new Error("useWorkstation must be used within WorkstationProvider");
  }

  return context;
}
