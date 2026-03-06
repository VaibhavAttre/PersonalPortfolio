import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        panel: "var(--panel)",
        panel2: "var(--panel-2)",
        line: "var(--line)",
        text: "var(--text)",
        muted: "var(--muted)",
        accent: "var(--accent)",
        accent2: "var(--accent-2)",
        warn: "var(--warn)",
      },
      boxShadow: {
        phosphor:
          "0 0 0 1px color-mix(in srgb, var(--accent) 18%, transparent), inset 0 0 0 1px rgba(255,255,255,0.02)",
      },
      animation: {
        flicker: "flicker 6s linear infinite",
        blink: "blink 1.1s steps(2, start) infinite",
        scan: "scan 9s linear infinite",
        boot: "boot 600ms ease-out both",
        rise: "rise 500ms ease-out both",
        pulseLine: "pulseLine 3s ease-in-out infinite",
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "0.98" },
          "4%": { opacity: "0.95" },
          "7%": { opacity: "1" },
          "8%": { opacity: "0.96" },
          "70%": { opacity: "0.99" },
        },
        blink: {
          "0%, 45%": { opacity: "1" },
          "46%, 100%": { opacity: "0" },
        },
        scan: {
          "0%": { transform: "translateY(-110%)" },
          "100%": { transform: "translateY(110vh)" },
        },
        boot: {
          "0%": { opacity: "0", transform: "translateY(8px) scale(0.99)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseLine: {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "0.7" },
        },
      },
      fontFamily: {
        mono: ["IBM Plex Mono", "Cascadia Mono", "JetBrains Mono", "Consolas", "monospace"],
        sans: ["IBM Plex Sans", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
