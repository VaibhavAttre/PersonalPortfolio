import { SectionFrame } from "@/components/workstation/section-frame";

export default function AboutPage() {
  return (
    <SectionFrame
      title="Machine Profile"
      path="/about/profile"
      subtitle="Grounded systems work across kernels, distributed telemetry, embedded tooling, and ML runtime infrastructure."
    >
      <div className="grid gap-4 xl:grid-cols-[1fr_0.9fr]">
        <div className="space-y-4">
          <div className="panel-muted p-4">
            <div className="text-xs uppercase tracking-[0.24em] text-accent">readme</div>
            <div className="mt-3 space-y-4 text-sm leading-7 text-muted">
              <p>
                I build software where state, failure modes, and performance characteristics matter. That usually means
                low-level systems, infrastructure with strong operational constraints, or tools that expose what the machine
                is actually doing instead of hiding it.
              </p>
              <p>
                The through-line is not a language or a stack. It is a bias toward debuggability, strong interfaces, and
                evidence-based optimization. I care about the shape of logs, the quality of instrumentation, and the moment
                when an abstraction leaks under production load.
              </p>
            </div>
          </div>
          <div className="panel-muted p-4">
            <div className="text-xs uppercase tracking-[0.24em] text-accent2">operating parameters</div>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {[
                ["primary domains", "kernels, infra, telemetry, edge systems, ML runtimes"],
                ["preferred tools", "Linux, perf, eBPF, GDB, QEMU, structured traces"],
                ["engineering style", "measure first, simplify interfaces, preserve escape hatches"],
                ["failure posture", "surface state early, design for triage and recovery"],
              ].map(([label, value]) => (
                <div key={label} className="border border-line p-3">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-muted">{label}</div>
                  <div className="mt-2 text-sm leading-6 text-text">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <div className="panel-muted p-4">
            <div className="text-xs uppercase tracking-[0.24em] text-accent">bio.log</div>
            <div className="mt-3 space-y-2 text-sm leading-7 text-muted">
              <div>[trace] built teaching kernels to understand scheduling and VM from the inside.</div>
              <div>[trace] worked on telemetry paths where bandwidth and reliability fight each other.</div>
              <div>[trace] shipped tooling for embedded and FPGA bring-up when generic tools were insufficient.</div>
              <div>[trace] designed runtime controls for ML evaluation and observability pipelines.</div>
            </div>
          </div>
          <div className="panel-muted p-4">
            <div className="text-xs uppercase tracking-[0.24em] text-accent2">current interests</div>
            <div className="mt-3 flex flex-wrap gap-2 text-xs uppercase text-text">
              {[
                "filesystems",
                "virtual memory",
                "scheduler design",
                "embedded observability",
                "trace tooling",
                "GPU runtimes",
                "performance forensics",
              ].map((item) => (
                <span key={item} className="border border-line px-2 py-2">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
