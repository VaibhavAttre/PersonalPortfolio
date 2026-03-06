import Link from "next/link";

import { projects } from "@/data/projects";
import { siteMeta } from "@/data/site";

export function HomeWorkspace() {
  const featured = projects.slice(0, 4);

  return (
    <div className="space-y-4">
      <section className="panel overflow-hidden">
        <div className="border-b border-line px-4 py-3 text-xs uppercase tracking-[0.26em] text-muted">login shell</div>
        <div className="grid gap-4 p-4 md:p-5 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-4">
            <div className="text-xs uppercase tracking-[0.3em] text-accent">/home/vaibhav</div>
            <h1 className="max-w-4xl text-3xl leading-tight text-text md:text-5xl">
              Systems and ML infra engineer working on kernels, inference, performance, and end-to-end software.
            </h1>
            <p className="max-w-3xl text-sm leading-7 text-muted md:text-base">
              I build low-level systems when the abstractions need to be understood from first principles, and I build
              product and infrastructure layers when those systems need to be shipped, measured, and debugged in the
              real world. Current work ranges from RISC-V operating systems and AI accelerator kernel optimization to
              edge-cloud inference pipelines and AWS-backed experiment runners.
            </p>
          </div>
          <div className="space-y-3">
            {[
              ["current base", siteMeta.location],
              ["domains", "operating systems // ML inference // infra // full-stack systems"],
              ["recent work", "Tenstorrent Blackhole kernels, GoFlyy pipeline, TinyOS, telemetry tooling"],
            ].map(([label, value]) => (
              <div key={label} className="panel-muted p-3">
                <div className="text-[11px] uppercase tracking-[0.22em] text-muted">{label}</div>
                <div className="mt-2 text-sm leading-6 text-text">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="panel p-4">
          <div className="mb-4 flex items-center justify-between border-b border-line pb-3 text-xs uppercase tracking-[0.26em] text-muted">
            <span>notable projects</span>
            <Link href="/projects" className="text-accent transition hover:text-text">
              open /projects
            </Link>
          </div>
          <div className="space-y-3">
            {featured.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="block border border-line px-3 py-3 transition hover:border-accent hover:bg-panel2"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-text">{project.title}</div>
                    <div className="mt-1 text-xs leading-6 text-muted">{project.shortDescription}</div>
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.22em] text-accent">{project.date}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="panel p-4">
          <div className="mb-4 border-b border-line pb-3 text-xs uppercase tracking-[0.26em] text-muted">operator notes</div>
          <div className="space-y-4 text-sm leading-7 text-muted">
            <p>
              The through-line in the work is systems discipline: understand the runtime, make state visible, and keep
              the feedback loop tight enough that performance and correctness are both inspectable.
            </p>
            <p>
              The portfolio is intentionally organized like a workstation because the projects here are easier to
              evaluate through interfaces, traces, and technical notes than through generic marketing copy.
            </p>
            <div className="panel-muted p-3 text-xs">
              <div className="uppercase tracking-[0.24em] text-accent">quick links</div>
              <div className="mt-2 flex flex-wrap gap-2">
                <Link href="/about" className="border border-line px-2 py-1 hover:border-accent hover:text-text">
                  cat about
                </Link>
                <Link href="/resume" className="border border-line px-2 py-1 hover:border-accent hover:text-text">
                  view resume
                </Link>
                <Link href={siteMeta.github} target="_blank" className="border border-line px-2 py-1 hover:border-accent hover:text-text">
                  github
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
