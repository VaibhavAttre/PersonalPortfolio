import type { Metadata } from "next";

import "@/app/globals.css";
import { WorkstationProvider } from "@/components/providers/workstation-provider";
import { CommandTerminal } from "@/components/workstation/command-terminal";
import { FilesystemPane } from "@/components/workstation/filesystem-pane";
import { MetadataPane } from "@/components/workstation/metadata-pane";
import { StatusBar } from "@/components/workstation/status-bar";
import { WorkstationChrome } from "@/components/workstation/workstation-chrome";

export const metadata: Metadata = {
  title: "Vaibhav Attre // Systems Workstation",
  description: "Retro-futurist workstation portfolio for a low-level systems and ML infra engineer.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <WorkstationProvider>
          <WorkstationChrome>
            <StatusBar />
            <CommandTerminal />
            <div className="grid-shell mt-3">
              <FilesystemPane />
              <main className="min-w-0">{children}</main>
              <div className="hidden xl:block">
                <MetadataPane />
              </div>
            </div>
            <div className="mt-3 xl:hidden">
              <MetadataPane />
            </div>
          </WorkstationChrome>
        </WorkstationProvider>
      </body>
    </html>
  );
}
