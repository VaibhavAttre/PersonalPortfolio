import Link from "next/link";

import { SectionFrame } from "@/components/workstation/section-frame";
import { siteMeta } from "@/data/site";

export default function ContactPage() {
  return (
    <SectionFrame
      title="Network Endpoints"
      path="/links/contact"
      subtitle="Reachability and external links presented as workstation endpoints instead of a generic social footer."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {[
          ["email", siteMeta.email, `mailto:${siteMeta.email}`],
          ["github", "github.com/VaibhavAttre", siteMeta.github],
          ["linkedin", "linkedin.com/in/vaibhav-attre-89005024a", siteMeta.linkedin],
          ["location", siteMeta.location, "#"],
        ].map(([label, value, href]) => (
          <div key={label} className="panel-muted p-4">
            <div className="text-xs uppercase tracking-[0.24em] text-accent">{label}</div>
            {href === "#" ? (
              <div className="mt-3 text-sm leading-7 text-text">{value}</div>
            ) : (
              <Link href={href} target="_blank" className="mt-3 block text-sm leading-7 text-text hover:text-accent">
                {value}
              </Link>
            )}
          </div>
        ))}
      </div>
    </SectionFrame>
  );
}
