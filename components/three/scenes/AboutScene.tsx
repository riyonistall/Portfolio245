"use client";

import { useFrame } from "@react-three/fiber";
import { Environment, Float, TorusKnot } from "@react-three/drei";
import { useRef } from "react";
import { Group, Mesh } from "three";
import { useAppStore } from "@/store";
import { ParticleField } from "../primitives/ParticleField";

export function AboutScene() {
  const group = useRef<Group>(null);
  const knot = useRef<Mesh>(null);
  const progress = useAppStore((s) => s.sectionProgress["about"] ?? 0);

  useFrame((state, delta) => {
    if (!group.current || !knot.current) return;
    const t = state.clock.getElapsedTime();
    knot.current.rotation.x = t * 0.35 + progress * Math.PI;
    knot.current.rotation.y = t * 0.25;
    group.current.position.x +=
      (1.6 - group.current.position.x) * Math.min(1, delta * 1.5);
  });

  return (
    <group ref={group} position={[1.6, 0, 0]}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <pointLight position={[-2, -2, 3]} intensity={1} color="#39ff14" />
      <Environment preset="warehouse" />

      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.8}>
        <TorusKnot ref={knot} args={[1.05, 0.3, 220, 24]}>
          <meshStandardMaterial
            color="#6a4c9c"
            metalness={0.85}
            roughness={0.15}
            emissive="#5a1ec7"
            emissiveIntensity={0.18}
          />
        </TorusKnot>
      </Float>

      <ParticleField count={300} radius={5} size={0.025} color="#39ff14" parallax={0.2} />
    </group>
  );
}
