"use client";

import { useFrame } from "@react-three/fiber";
import { Environment, Float, RoundedBox } from "@react-three/drei";
import { useMemo, useRef } from "react";
import { Color, Group } from "three";
import { useAppStore } from "@/store";
import { projects } from "@/data/projects";
import { ParticleField } from "../primitives/ParticleField";

const slugIndex: Record<string, number> = projects.reduce(
  (acc, p, i) => {
    acc[p.slug] = i;
    return acc;
  },
  {} as Record<string, number>,
);

const accents = projects.map((p) => new Color(p.accent ?? "#a06bff"));

export function WorkScene() {
  const group = useRef<Group>(null);
  const hovered = useAppStore((s) => s.hoveredProject);
  const progress = useAppStore((s) => s.sectionProgress["work"] ?? 0);

  const cards = useMemo(
    () =>
      projects.map((p, i) => {
        const angle = (i / projects.length) * Math.PI * 2;
        return {
          slug: p.slug,
          x: Math.cos(angle) * 3.5,
          y: Math.sin(angle * 1.3) * 1.6,
          z: Math.sin(angle) * 3.5,
          rot: angle,
          color: accents[i],
        };
      }),
    [],
  );

  useFrame((state, delta) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    const targetRot = progress * Math.PI * 1.5 + t * 0.05;
    group.current.rotation.y +=
      (targetRot - group.current.rotation.y) * Math.min(1, delta * 1.5);
    group.current.children.forEach((child, i) => {
      const slug = projects[i]?.slug;
      const isHovered = hovered === slug;
      const target = isHovered ? 1.45 : 1;
      child.scale.setScalar(
        child.scale.x + (target - child.scale.x) * Math.min(1, delta * 6),
      );
    });
  });

  return (
    <group>
      <ambientLight intensity={0.4} />
      <directionalLight position={[2, 3, 4]} intensity={1.1} />
      <pointLight position={[-3, -2, 2]} intensity={0.8} color="#00b4ff" />
      <Environment preset="studio" />

      <group ref={group}>
        {cards.map((c) => (
          <Float
            key={c.slug}
            speed={1 + slugIndex[c.slug] * 0.05}
            rotationIntensity={0.5}
            floatIntensity={1}
          >
            <group position={[c.x, c.y, c.z]} rotation={[0, c.rot, 0]}>
              <RoundedBox args={[1.1, 1.5, 0.08]} radius={0.08} smoothness={4}>
                <meshStandardMaterial
                  color={c.color}
                  metalness={0.55}
                  roughness={0.18}
                  emissive={c.color}
                  emissiveIntensity={0.18}
                />
              </RoundedBox>
            </group>
          </Float>
        ))}
      </group>

      <ParticleField count={350} radius={6} size={0.03} color="#ffffff" parallax={0.25} />
    </group>
  );
}
