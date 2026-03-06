import { notFound } from "next/navigation";

import { ProjectDetail } from "@/components/workstation/project-detail";
import { SectionFrame } from "@/components/workstation/section-frame";
import { projects, projectsBySlug } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projectsBySlug[slug];

  if (!project) {
    notFound();
  }

  return (
    <SectionFrame title={project.title} path={`/projects/${project.slug}`} subtitle={project.shortDescription}>
      <ProjectDetail project={project} />
    </SectionFrame>
  );
}
