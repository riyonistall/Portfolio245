"use client";

import { ReactNode, useEffect } from "react";
import { useAppStore } from "@/store";
import { flags } from "@/config/flags";

export function LenisProvider({ children }: { children: ReactNode }) {
  const setProgress = useAppStore((s) => s.setProgress);

  useEffect(() => {
    if (!flags.enableLenis) return;
    let lenis: { destroy: () => void; raf: (t: number) => void } | null = null;
    let raf = 0;
    let cancelled = false;
    (async () => {
      const Lenis = (await import("lenis")).default;
      if (cancelled) return;
      lenis = new Lenis({
        duration: 1.1,
        smoothWheel: true,
        wheelMultiplier: 1,
      }) as unknown as { destroy: () => void; raf: (t: number) => void };

      const loop = (t: number) => {
        lenis?.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    })();

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      setProgress(p);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
      lenis?.destroy();
    };
  }, [setProgress]);

  return <>{children}</>;
}
