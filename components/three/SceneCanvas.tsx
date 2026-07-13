"use client";

import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, PerformanceMonitor, Preload, View } from "@react-three/drei";
import { Suspense, useState } from "react";
import { useAppStore } from "@/store";

export default function SceneCanvas() {
  const performanceMode = useAppStore((s) => s.performanceMode);
  const [dpr, setDpr] = useState<[number, number]>([1, 2]);

  if (performanceMode) return null;

  return (
    <Canvas
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        stencil: false,
        depth: true,
      }}
      dpr={dpr}
      camera={{ position: [0, 0, 6], fov: 45 }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
        pointerEvents: "none",
      }}
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
    >
      <PerformanceMonitor
        onDecline={() => setDpr([1, 1.25])}
        onIncline={() => setDpr([1, 2])}
      />
      <AdaptiveDpr pixelated />
      <Suspense fallback={null}>
        <View.Port />
      </Suspense>
      <Preload all />
    </Canvas>
  );
}
