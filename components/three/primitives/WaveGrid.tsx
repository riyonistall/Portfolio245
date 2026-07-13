"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { BufferAttribute, Color, Mesh, PlaneGeometry } from "three";
import { useAppStore } from "@/store";

interface WaveGridProps {
  size?: number;
  segments?: number;
  amplitude?: number;
  color?: string;
  sectionId?: string;
}

export function WaveGrid({
  size = 14,
  segments = 80,
  amplitude = 0.55,
  color = "#6a4c9c",
  sectionId,
}: WaveGridProps) {
  const ref = useRef<Mesh>(null);
  const geom = useMemo(
    () => new PlaneGeometry(size, size, segments, segments),
    [size, segments],
  );
  const base = useMemo(() => {
    const a = (geom.attributes.position as BufferAttribute).array as Float32Array;
    return Float32Array.from(a);
  }, [geom]);

  const sectionProgress = useAppStore((s) =>
    sectionId ? s.sectionProgress[sectionId] ?? 0 : 0,
  );

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    const pos = geom.attributes.position as BufferAttribute;
    const arr = pos.array as Float32Array;
    const k = 0.6 + sectionProgress * 1.6;
    for (let i = 0; i < arr.length; i += 3) {
      const x = base[i];
      const y = base[i + 1];
      const d = Math.sqrt(x * x + y * y);
      arr[i + 2] =
        Math.sin(d * 1.4 - t * 1.6) * amplitude * (1 - Math.min(1, d / size)) * k +
        Math.cos(x * 0.6 + t * 0.6) * 0.15 * k;
    }
    pos.needsUpdate = true;
    ref.current.rotation.z = t * 0.05;
  });

  const c = useMemo(() => new Color(color), [color]);

  return (
    <mesh ref={ref} geometry={geom} rotation={[-Math.PI / 2.4, 0, 0]} position={[0, -1.5, 0]}>
      <meshBasicMaterial color={c} wireframe transparent opacity={0.55} />
    </mesh>
  );
}
