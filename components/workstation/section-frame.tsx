import { PropsWithChildren } from "react";

type SectionFrameProps = PropsWithChildren<{
  title: string;
  path: string;
  subtitle?: string;
}>;

export function SectionFrame({ title, path, subtitle, children }: SectionFrameProps) {
  return (
    <section className="panel animate-boot overflow-hidden">
      <div className="border-b border-line px-4 py-3">
        <div className="text-xs uppercase tracking-[0.24em] text-accent">{path}</div>
        <div className="mt-2 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <h1 className="text-2xl text-text md:text-3xl">{title}</h1>
          {subtitle ? <p className="max-w-2xl text-sm leading-6 text-muted">{subtitle}</p> : null}
        </div>
      </div>
      <div className="p-4 md:p-5">{children}</div>
    </section>
  );
}
