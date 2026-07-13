"use client";

import { Instance, Instances } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { Color, Group } from "three";

interface InstancedTilesProps {
  count?: number;
  hue?: number;
  spread?: number;
}

export function InstancedTiles({
  count = 60,
  hue = 200,
  spread = 5,
}: InstancedTilesProps) {
  const group = useRef<Group>(null);

  const tiles = useMemo(() => {
    const arr: { x: number; y: number; z: number; r: number; s: number }[] = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        x: (Math.random() - 0.5) * spread * 2,
        y: (Math.random() - 0.5) * spread * 2,
        z: (Math.random() - 0.5) * spread,
        r: Math.random() * Math.PI,
        s: 0.15 + Math.random() * 0.5,
      });
    }
    return arr;
  }, [count, spread]);

  const color = useMemo(() => new Color().setHSL(hue / 360, 0.6, 0.6), [hue]);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.05;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
  });

  return (
    <group ref={group}>
      <Instances limit={count} range={count}>
        <boxGeometry args={[0.4, 0.4, 0.05]} />
        <meshStandardMaterial
          color={color}
          metalness={0.5}
          roughness={0.25}
          emissive={color}
          emissiveIntensity={0.15}
        />
        {tiles.map((t, i) => (
          <Instance
            key={i}
            position={[t.x, t.y, t.z]}
            rotation={[t.r, t.r * 0.5, 0]}
            scale={t.s}
          />
        ))}
      </Instances>
    </group>
  );
}
