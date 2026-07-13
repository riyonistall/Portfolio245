"use client";

import { MotionConfig } from "framer-motion";
import { ReactNode, useEffect } from "react";
import { useGPUTier } from "@/hooks/useGPUTier";
import { useAppStore } from "@/store";

export function Providers({ children }: { children: ReactNode }) {
  const { ready, tier, webgl2 } = useGPUTier();
  const setPerformanceMode = useAppStore((s) => s.setPerformanceMode);
  const gameMode = useAppStore((s) => s.gameMode);

  useEffect(() => {
    if (!ready) return;
    const stored =
      typeof localStorage !== "undefined"
        ? localStorage.getItem("performanceMode")
        : null;
    if (stored === "1") {
      setPerformanceMode(true);
      return;
    }
    if (!webgl2 || tier < 1) {
      setPerformanceMode(true);
    }
  }, [ready, tier, webgl2, setPerformanceMode]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.dataset.gamemode = gameMode ? "on" : "off";
  }, [gameMode]);

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </MotionConfig>
  );
}
