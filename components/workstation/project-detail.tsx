import Image from "next/image";
import Link from "next/link";

import { Project } from "@/lib/types";
import { formatCategory } from "@/lib/utils";

type ProjectDetailProps = {
  project: Project;
};

export function ProjectDetail({ project }: ProjectDetailProps) {
  const sections: Array<{ title: string; content: string | string[] }> = [
    { title: "overview", content: project.problem },
    { title: "implementation", content: project.implementation },
    { title: "challenges", content: project.challenges },
    { title: "outcomes", content: project.outcomes },
    { title: "architecture notes", content: project.architectureNotes },
  ];

  return (
    <div className="space-y-4">
      <div className="panel overflow-hidden">
        <div className="relative h-64 border-b border-line bg-panel2 md:h-80">
          <Image src={project.featuredImage.src} alt={project.featuredImage.alt} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
        </div>
        <div className="grid gap-4 p-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-accent">{formatCategory(project.category)}</div>
            <h2 className="mt-2 text-2xl text-text">{project.title}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{project.longDescription}</p>
          </div>
          <div className="panel-muted p-3 text-sm">
            <div className="grid grid-cols-2 gap-3 text-xs uppercase text-muted">
              <span>date: {project.date}</span>
              <span>status: {project.status}</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.links.map((link) => (
                <Link
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  className="border border-line px-2 py-2 text-xs text-text transition hover:border-accent hover:text-accent"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_0.95fr]">
        <div className="space-y-4">
          {sections.map((section) => (
            <div key={section.title} className="panel p-4">
              <div className="mb-3 text-xs uppercase tracking-[0.24em] text-accent">{section.title}</div>
              {Array.isArray(section.content) ? (
                <div className="space-y-2 text-sm leading-7 text-muted">
                  {section.content.map((item) => (
                    <div key={item} className="border-l border-line pl-3">
                      {item}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm leading-7 text-muted">{section.content}</p>
              )}
            </div>
          ))}
        </div>
        <div className="space-y-4">
          <div className="panel p-4">
            <div className="mb-3 text-xs uppercase tracking-[0.24em] text-accent2">stack</div>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((item) => (
                <span key={item} className="border border-line px-2 py-2 text-xs text-text">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="panel p-4">
            <div className="mb-3 text-xs uppercase tracking-[0.24em] text-accent2">highlights</div>
            <div className="space-y-2 text-sm leading-7 text-muted">
              {project.highlights.map((item) => (
                <div key={item} className="border-l border-line pl-3">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="panel p-4">
            <div className="mb-3 text-xs uppercase tracking-[0.24em] text-accent2">metrics</div>
            <div className="grid gap-2 sm:grid-cols-3 xl:grid-cols-1">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="panel-muted p-3">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-muted">{metric.label}</div>
                  <div className="mt-2 text-lg text-text">{metric.value}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="panel p-4">
            <div className="mb-3 text-xs uppercase tracking-[0.24em] text-accent2">media</div>
            <div className="space-y-3">
              {project.galleryImages.map((image) => (
                <div key={image.src} className="panel-muted overflow-hidden">
                  <div className="relative h-40 border-b border-line">
                    <Image src={image.src} alt={image.alt} fill className="object-cover" />
                  </div>
                  <div className="p-3 text-xs leading-6 text-muted">{image.caption}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
