import Image from "next/image";
import Link from "next/link";

import { Project } from "@/lib/types";
import { formatCategory } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group panel block overflow-hidden transition hover:border-accent hover:shadow-phosphor"
    >
      <div className="relative h-40 border-b border-line bg-panel2">
        <Image src={project.featuredImage.src} alt={project.featuredImage.alt} fill className="object-cover opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-accent">{formatCategory(project.category)}</div>
            <h3 className="mt-2 text-lg text-text">{project.title}</h3>
          </div>
          <div className="border border-line px-2 py-1 text-[11px] uppercase text-muted">{project.status}</div>
        </div>
        <p className="mt-3 text-sm leading-6 text-muted">{project.shortDescription}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-[11px] uppercase text-muted">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="border border-line px-2 py-1">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
