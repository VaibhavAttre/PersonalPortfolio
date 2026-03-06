"use client";

import { siteMeta } from "@/data/site";
import { useWorkstation } from "@/components/providers/workstation-provider";

export function StatusBar() {
  const { currentPath } = useWorkstation();

  return (
    <header className="panel sticky top-0 z-30 flex items-center justify-between gap-3 px-4 py-3 text-xs uppercase tracking-[0.24em] text-muted">
      <span className="text-accent crt-text">{siteMeta.name}.ws</span>
      <div className="overflow-hidden text-ellipsis whitespace-nowrap border border-line bg-panel2 px-3 py-2 text-text">
        {currentPath}
      </div>
    </header>
  );
}
