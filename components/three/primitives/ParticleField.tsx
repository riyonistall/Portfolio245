"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { AdditiveBlending, BufferAttribute, Color, Points } from "three";
import { useAppStore } from "@/store";

interface ParticleFieldProps {
  count?: number;
  radius?: number;
  size?: number;
  color?: string;
  parallax?: number;
}

export function ParticleField({
  count = 600,
  radius = 8,
  size = 0.04,
  color = "#ffffff",
  parallax = 0.4,
}: ParticleFieldProps) {
  const points = useRef<Points>(null);
  const cursor = useAppStore((s) => s.cursor);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = Math.cbrt(Math.random()) * radius;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi) * 0.5;
    }
    return arr;
  }, [count, radius]);

  const c = useMemo(() => new Color(color), [color]);

  useFrame((state, delta) => {
    if (!points.current) return;
    points.current.rotation.y += delta * 0.04;
    const tx = (cursor.x - 0.5) * parallax;
    const ty = -(cursor.y - 0.5) * parallax;
    points.current.position.x += (tx - points.current.position.x) * Math.min(1, delta * 2);
    points.current.position.y += (ty - points.current.position.y) * Math.min(1, delta * 2);
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        color={c}
        sizeAttenuation
        transparent
        opacity={0.85}
        blending={AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
