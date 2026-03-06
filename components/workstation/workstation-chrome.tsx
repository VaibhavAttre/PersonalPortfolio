"use client";

import { PropsWithChildren, useEffect } from "react";

import { useWorkstation } from "@/components/providers/workstation-provider";
import { BootSequence } from "@/components/workstation/boot-sequence";

export function WorkstationChrome({ children }: PropsWithChildren) {
  const { bootVisible, skipBoot } = useWorkstation();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (bootVisible && event.key === "Escape") {
        skipBoot();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [bootVisible, skipBoot]);

  return (
    <>
      <BootSequence visible={bootVisible} onSkip={skipBoot} />
      <div className="scanline animate-scan" />
      <div className="mx-auto min-h-screen max-w-[1600px] px-3 py-3 font-mono md:px-4">{children}</div>
    </>
  );
}
