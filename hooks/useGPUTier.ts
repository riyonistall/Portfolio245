"use client";

import { useEffect, useState } from "react";

export interface GPUInfo {
  ready: boolean;
  tier: number;
  isMobile: boolean;
  webgl2: boolean;
}

export function useGPUTier(): GPUInfo {
  const [info, setInfo] = useState<GPUInfo>({
    ready: false,
    tier: 2,
    isMobile: false,
    webgl2: true,
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
      let webgl2 = false;
      try {
        const c = document.createElement("canvas");
        webgl2 = !!c.getContext("webgl2");
      } catch {
        webgl2 = false;
      }
      try {
        const { getGPUTier } = await import("detect-gpu");
        const t = await getGPUTier();
        if (cancelled) return;
        setInfo({ ready: true, tier: t.tier ?? 1, isMobile, webgl2 });
      } catch {
        if (cancelled) return;
        setInfo({ ready: true, tier: 1, isMobile, webgl2 });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return info;
}
