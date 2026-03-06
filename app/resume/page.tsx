import Link from "next/link";

import { SectionFrame } from "@/components/workstation/section-frame";
import { resumeData } from "@/data/resume";
import { siteMeta } from "@/data/site";

export default function ResumePage() {
  return (
    <SectionFrame
      title="Operator Record"
      path="/resume"
      subtitle="Resume material is rendered as structured technical history, with a downloadable PDF for the canonical document."
    >
      <div className="space-y-4">
        <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-4">
            <div className="panel-muted p-4">
              <div className="text-xs uppercase tracking-[0.24em] text-accent">summary</div>
              <p className="mt-3 text-sm leading-7 text-muted">{resumeData.summary}</p>
            </div>
            <div className="panel-muted p-4">
              <div className="text-xs uppercase tracking-[0.24em] text-accent2">education</div>
              <div className="mt-3 space-y-2 text-sm leading-7 text-muted">
                <div className="text-text">{resumeData.education.school}</div>
                <div>{resumeData.education.degree}</div>
                <div>{resumeData.education.location}</div>
                <div>{resumeData.education.graduation}</div>
                <div>GPA: {resumeData.education.gpa}</div>
                <div>Coursework: {resumeData.education.coursework.join(", ")}</div>
              </div>
            </div>
            <div className="panel-muted p-4">
              <div className="text-xs uppercase tracking-[0.24em] text-accent">skills</div>
              <div className="mt-3 space-y-3">
                {resumeData.skills.map((group) => (
                  <div key={group.label} className="border border-line p-3">
                    <div className="text-[11px] uppercase tracking-[0.2em] text-muted">{group.label}</div>
                    <div className="mt-2 text-sm leading-6 text-text">{group.items.join(" | ")}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="panel-muted p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="text-xs uppercase tracking-[0.24em] text-accent2">download</div>
                <Link
                  href="/Vaibhav-Attre-Resume.pdf"
                  target="_blank"
                  className="border border-line px-3 py-2 text-xs uppercase tracking-[0.2em] text-text hover:border-accent"
                >
                  open pdf
                </Link>
              </div>
              <div className="mt-3 space-y-2 text-sm leading-7 text-muted">
                <div>{siteMeta.email}</div>
                <Link href={siteMeta.github} target="_blank" className="block text-text hover:text-accent">
                  {siteMeta.github}
                </Link>
                <Link href={siteMeta.linkedin} target="_blank" className="block text-text hover:text-accent">
                  {siteMeta.linkedin}
                </Link>
              </div>
            </div>
            <div className="panel-muted p-4">
              <div className="text-xs uppercase tracking-[0.24em] text-accent">activities & awards</div>
              <div className="mt-3 space-y-2 text-sm leading-7 text-muted">
                {resumeData.activities.map((item) => (
                  <div key={item} className="border-l border-line pl-3">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="panel-muted p-4">
          <div className="text-xs uppercase tracking-[0.24em] text-accent">experience</div>
          <div className="mt-3 space-y-4">
            {resumeData.experience.map((entry) => (
              <div key={`${entry.company}-${entry.role}`} className="border border-line p-4">
                <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                  <div>
                    <div className="text-text">{entry.company}</div>
                    <div className="text-sm text-muted">{entry.role}</div>
                  </div>
                  <div className="text-xs uppercase tracking-[0.2em] text-muted">
                    <div>{entry.date}</div>
                    <div className="mt-1">{entry.location}</div>
                  </div>
                </div>
                <div className="mt-3 space-y-2 text-sm leading-7 text-muted">
                  {entry.bullets.map((bullet) => (
                    <div key={bullet} className="border-l border-line pl-3">
                      {bullet}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel-muted p-4">
          <div className="text-xs uppercase tracking-[0.24em] text-accent2">selected projects</div>
          <div className="mt-3 grid gap-4 xl:grid-cols-3">
            {resumeData.projects.map((project) => (
              <div key={project.name} className="border border-line p-4">
                <div className="text-text">{project.name}</div>
                <div className="mt-1 text-sm text-muted">{project.stack}</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-accent">{project.date}</div>
                <div className="mt-3 space-y-2 text-sm leading-7 text-muted">
                  {project.bullets.map((bullet) => (
                    <div key={bullet} className="border-l border-line pl-3">
                      {bullet}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
