"use client";

import { useEffect } from "react";
import { useAppStore } from "@/store";

export function CursorTracker() {
  const setCursor = useAppStore((s) => s.setCursor);
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const x = e.clientX / Math.max(1, window.innerWidth);
      const y = e.clientY / Math.max(1, window.innerHeight);
      setCursor(x, y);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [setCursor]);
  return null;
}
