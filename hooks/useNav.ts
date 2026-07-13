"use client";

import { useCallback } from "react";
import { useAppStore } from "@/store";
import { levels } from "@/data/levels";

export function useNav() {
  const setCurrentIndex = useAppStore((s) => s.setCurrentIndex);

  const goTo = useCallback(
    (id: string) => {
      const idx = levels.findIndex((l) => l.id === id);
      if (idx < 0) return;
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setCurrentIndex(idx);
    },
    [setCurrentIndex],
  );

  const next = useCallback(() => {
    const i = useAppStore.getState().currentIndex;
    const target = Math.min(levels.length - 1, i + 1);
    goTo(levels[target].id);
  }, [goTo]);

  const prev = useCallback(() => {
    const i = useAppStore.getState().currentIndex;
    const target = Math.max(0, i - 1);
    goTo(levels[target].id);
  }, [goTo]);

  const goIndex = useCallback(
    (i: number) => {
      const clamped = Math.max(0, Math.min(levels.length - 1, i));
      goTo(levels[clamped].id);
    },
    [goTo],
  );

  return { goTo, next, prev, goIndex };
}
