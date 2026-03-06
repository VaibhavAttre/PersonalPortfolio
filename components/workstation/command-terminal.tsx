"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

import { siteMeta } from "@/data/site";
import { getCommandSuggestions } from "@/lib/commands";
import { useWorkstation } from "@/components/providers/workstation-provider";

export function CommandTerminal() {
  const { runCommand, terminalHistory, terminalRef, moveHistoryCursor, bootVisible, focusTerminal, promptPath } =
    useWorkstation();
  const [value, setValue] = useState("");
  const didAutoFocus = useRef(false);
  const historyContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!bootVisible && !didAutoFocus.current) {
      focusTerminal();
      didAutoFocus.current = true;
    }
  }, [bootVisible, focusTerminal]);

  useEffect(() => {
    const container = historyContainerRef.current;
    if (!container) {
      return;
    }

    container.scrollTop = container.scrollHeight;
  }, [terminalHistory]);

  const suggestions = useMemo(() => getCommandSuggestions(value), [value]);
  const activeSuggestion = suggestions[0] ?? "help";
  const promptLabel = `${siteMeta.promptUser}@ws:${promptPath}$`;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runCommand(value);
    setValue("");
  }

  return (
    <section className="panel mt-3 overflow-hidden">
      <div className="border-b border-line px-4 py-2 text-xs uppercase tracking-[0.28em] text-muted">shell bus</div>
      <div ref={historyContainerRef} className="max-h-[220px] overflow-y-auto px-4 py-4 text-sm md:text-[15px]">
        <div className="space-y-3">
          {terminalHistory.map((entry, index) => (
            <div key={`${entry.command}-${index}`} className="animate-rise">
              <div className="mb-1 break-all text-accent">{promptLabel} {entry.command}</div>
              {entry.lines.map((line, lineIndex) => (
                <div key={`${line}-${lineIndex}`} className="mt-1 whitespace-pre-wrap text-text">
                  {line}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <form onSubmit={onSubmit} className="border-t border-line bg-panel2 px-4 py-3">
        <label className="flex flex-col gap-2 md:flex-row md:items-center md:gap-3">
          <span className="shrink-0 text-sm text-accent">{promptLabel}</span>
          <input
            ref={terminalRef}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "ArrowUp") {
                event.preventDefault();
                setValue(moveHistoryCursor("up"));
              }

              if (event.key === "ArrowDown") {
                event.preventDefault();
                setValue(moveHistoryCursor("down"));
              }

              if (event.key === "Tab") {
                event.preventDefault();
                setValue(activeSuggestion);
              }
            }}
            className="min-w-0 flex-1 bg-transparent text-text outline-none placeholder:text-muted"
            placeholder="help"
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
          />
        </label>
        <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
          {suggestions.slice(0, 5).map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => setValue(suggestion)}
              className="border border-line px-2 py-1 text-muted transition hover:border-accent hover:text-text"
            >
              {suggestion}
            </button>
          ))}
          <span className="self-center text-muted">tab completes top match</span>
        </div>
      </form>
    </section>
  );
}
