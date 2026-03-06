"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { projectsBySlug } from "@/data/projects";
import { siteMeta } from "@/data/site";
import { useWorkstation } from "@/components/providers/workstation-provider";

export function MetadataPane() {
  const pathname = usePathname();
  const { inspectMode, currentPath } = useWorkstation();
  const projectSlug = pathname.startsWith("/projects/") ? pathname.split("/")[2] : null;
  const project = projectSlug ? projectsBySlug[projectSlug] : null;

  return (
    <aside className="panel min-h-[420px] p-3">
      <div className="mb-3 flex items-center justify-between border-b border-line pb-3 text-xs uppercase tracking-[0.28em] text-muted">
        <span>inspect</span>
        <span className={inspectMode ? "text-accent" : "text-muted"}>{inspectMode ? "armed" : "idle"}</span>
      </div>
      <div className="space-y-4 text-sm">
        <div className="panel-muted p-3">
          <div className="text-xs uppercase tracking-[0.24em] text-muted">path</div>
          <div className="mt-2 text-text">{currentPath}</div>
        </div>

        {project ? (
          <div className="space-y-3">
            <div className="text-xs uppercase tracking-[0.24em] text-accent">module manifest</div>
            <div className="panel-muted p-3">
              <div className="text-text">{project.title}</div>
              <div className="mt-2 text-xs text-muted">{project.shortDescription}</div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] uppercase text-muted">
                <span>status: {project.status}</span>
                <span>date: {project.date}</span>
                <span>class: {project.category}</span>
                <span>stack: {project.techStack.length}</span>
              </div>
            </div>
            <div className="panel-muted p-3">
              <div className="text-xs uppercase tracking-[0.24em] text-muted">links</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.links.map((link) => (
                  <Link
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    className="border border-line px-2 py-1 text-xs text-text transition hover:border-accent hover:text-accent"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="panel-muted p-3">
            <div className="text-xs uppercase tracking-[0.24em] text-accent2">operator</div>
            <div className="mt-2 text-text">{siteMeta.role}</div>
            <div className="mt-3 space-y-1 text-xs text-muted">
              <div>location: {siteMeta.location}</div>
              <div>mail: {siteMeta.email}</div>
              <div>focus: systems / inference / performance / full-stack delivery</div>
            </div>
          </div>
        )}

        <div className="panel-muted p-3 text-xs text-muted">
          <div className="mb-2 uppercase tracking-[0.24em] text-accent">controls</div>
          <div>`/` focus shell</div>
          <div>`tab` complete command</div>
          <div>`?` help</div>
          <div>`esc` close inspect</div>
        </div>
      </div>
    </aside>
  );
}
