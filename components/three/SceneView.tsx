"use client";

import dynamic from "next/dynamic";
import { MutableRefObject, ReactNode, RefObject, Suspense } from "react";
import { useAppStore } from "@/store";

const View = dynamic(
  () => import("@react-three/drei").then((m) => m.View),
  { ssr: false },
);

interface SceneViewProps {
  trackRef: RefObject<HTMLDivElement>;
  className?: string;
  children: ReactNode;
}

export function SceneView({ trackRef, className, children }: SceneViewProps) {
  const performanceMode = useAppStore((s) => s.performanceMode);
  if (performanceMode) return null;
  return (
    <View
      track={trackRef as unknown as MutableRefObject<HTMLElement>}
      className={className}
    >
      <Suspense fallback={null}>{children}</Suspense>
    </View>
  );
}
