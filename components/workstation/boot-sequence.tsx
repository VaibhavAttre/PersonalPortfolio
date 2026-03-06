"use client";

import { bootLines, siteMeta } from "@/data/site";

type BootSequenceProps = {
  visible: boolean;
  onSkip: () => void;
};

export function BootSequence({ visible, onSkip }: BootSequenceProps) {
  if (!visible) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 bg-bg/95 px-4 py-6 backdrop-blur-[1px]">
      <div className="mx-auto flex h-full max-w-5xl flex-col justify-between panel p-4 md:p-6">
        <div className="flex items-center justify-between border-b border-line pb-3 text-xs uppercase tracking-[0.28em] text-muted">
          <span>{siteMeta.name}.boot</span>
          <button
            className="border border-line px-3 py-2 text-[11px] text-text transition hover:border-accent hover:text-accent"
            onClick={onSkip}
          >
            skip [esc]
          </button>
        </div>
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-accent crt-text">retro-futurist workstation init</p>
          <div className="panel-muted min-h-[280px] p-4 text-sm text-text">
            {bootLines.map((line, index) => (
              <div
                key={line}
                className="animate-rise opacity-0"
                style={{ animationDelay: `${index * 140}ms`, animationFillMode: "forwards" }}
              >
                {line}
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-line pt-3 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <span>Loading command bus, filesystem tree, and process monitor.</span>
          <button
            className="border border-line bg-panel2 px-4 py-2 text-text transition hover:border-accent hover:text-accent"
            onClick={onSkip}
          >
            enter workstation
          </button>
        </div>
      </div>
    </div>
  );
}
