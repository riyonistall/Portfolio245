"use client";

import { RefObject, useEffect } from "react";
import { useAppStore } from "@/store";

export function useSectionProgress(
  ref: RefObject<HTMLElement>,
  id: string,
) {
  const setSectionProgress = useAppStore((s) => s.setSectionProgress);
  const setActiveScene = useAppStore((s) => s.setActiveScene);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const tick = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const start = rect.top;
      const end = rect.bottom;
      const total = rect.height + vh;
      const seen = vh - start;
      let p = seen / total;
      if (p < 0) p = 0;
      if (p > 1) p = 1;
      setSectionProgress(id, p);

      const center = (start + end) / 2;
      if (center > 0 && center < vh) {
        setActiveScene(id);
      }
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, id, setSectionProgress, setActiveScene]);
}
