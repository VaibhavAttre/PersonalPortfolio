"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { projects } from "@/data/projects";
import { navItems } from "@/data/site";
import { cn } from "@/lib/utils";

export function FilesystemPane() {
  const pathname = usePathname();

  return (
    <aside className="panel min-h-[420px] p-3">
      <div className="mb-3 border-b border-line pb-3 text-xs uppercase tracking-[0.28em] text-muted">filesystem</div>
      <div className="space-y-4 text-sm">
        <div>
          <div className="mb-2 text-xs uppercase tracking-[0.22em] text-accent">/sys</div>
          <div className="space-y-1">
            {navItems.map((item) => {
              const href = item.id === "home" ? "/" : `/${item.id}`;
              const active = item.id === "home" ? pathname === "/" : pathname.startsWith(href);

              return (
                <Link
                  key={item.id}
                  href={href}
                  className={cn(
                    "flex items-center justify-between border border-transparent px-2 py-2 text-muted transition hover:border-line hover:bg-panel2 hover:text-text",
                    active && "border-line bg-panel2 text-text shadow-phosphor",
                  )}
                >
                  <span>{item.path}</span>
                  <span className="text-[11px] uppercase">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
        <div>
          <div className="mb-2 text-xs uppercase tracking-[0.22em] text-accent2">/projects</div>
          <div className="space-y-1">
            {projects.map((project) => {
              const href = `/projects/${project.slug}`;
              const active = pathname === href;

              return (
                <Link
                  key={project.slug}
                  href={href}
                  className={cn(
                    "block border border-transparent px-2 py-2 text-muted transition hover:border-line hover:bg-panel2 hover:text-text",
                    active && "border-line bg-panel2 text-text",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span>{project.slug}</span>
                    <span className="text-[11px] uppercase">{project.status}</span>
                  </div>
                  <div className="mt-1 text-[11px] text-muted">{project.category}</div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
}
