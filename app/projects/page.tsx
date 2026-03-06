"use client";

import { useMemo, useState } from "react";

import { ProjectCard } from "@/components/workstation/project-card";
import { SectionFrame } from "@/components/workstation/section-frame";
import { projectCategories, projects } from "@/data/projects";
import { formatCategory } from "@/lib/utils";

export default function ProjectsPage() {
  const [filter, setFilter] = useState<string>("all");

  const visibleProjects = useMemo(() => {
    if (filter === "all") {
      return projects;
    }

    return projects.filter((project) => project.category === filter);
  }, [filter]);

  return (
    <SectionFrame
      title="Mounted Projects"
      path="/projects"
      subtitle="Projects are rendered like executable modules: browse by domain, inspect the manifest, then open detailed technical notes."
    >
      <div className="space-y-4">
        <div className="panel-muted p-3">
          <div className="mb-3 text-xs uppercase tracking-[0.24em] text-muted">filters</div>
          <div className="flex flex-wrap gap-2">
            <button
              className={`border px-3 py-2 text-xs uppercase tracking-[0.2em] transition ${
                filter === "all" ? "border-accent text-text" : "border-line text-muted hover:border-accent hover:text-text"
              }`}
              onClick={() => setFilter("all")}
            >
              all
            </button>
            {projectCategories.map((category) => (
              <button
                key={category}
                className={`border px-3 py-2 text-xs uppercase tracking-[0.2em] transition ${
                  filter === category ? "border-accent text-text" : "border-line text-muted hover:border-accent hover:text-text"
                }`}
                onClick={() => setFilter(category)}
              >
                {formatCategory(category)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
