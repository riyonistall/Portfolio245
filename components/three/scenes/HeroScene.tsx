"use client";

import { useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Icosahedron,
  MeshDistortMaterial,
  Sparkles,
  TorusKnot,
} from "@react-three/drei";
import { useRef } from "react";
import { Group, Mesh } from "three";
import { useAppStore } from "@/store";
import { ParticleField } from "../primitives/ParticleField";

export function HeroScene() {
  const group = useRef<Group>(null);
  const blob = useRef<Mesh>(null);
  const knot = useRef<Mesh>(null);
  const cursor = useAppStore((s) => s.cursor);
  const progress = useAppStore((s) => s.sectionProgress["hero"] ?? 0);

  useFrame((state, delta) => {
    if (!group.current || !blob.current) return;
    const t = state.clock.getElapsedTime();
    const targetX = (cursor.x - 0.5) * 0.7;
    const targetY = -(cursor.y - 0.5) * 0.45;
    group.current.rotation.x +=
      (targetY - group.current.rotation.x) * Math.min(1, delta * 3);
    group.current.rotation.y +=
      (targetX - group.current.rotation.y) * Math.min(1, delta * 3);
    blob.current.rotation.z = t * 0.18;
    blob.current.position.y = -progress * 1.6;
    if (knot.current) {
      knot.current.rotation.x = t * 0.4;
      knot.current.rotation.y = t * 0.25;
    }
  });

  return (
    <group ref={group}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} />
      <pointLight position={[-3, -2, 2]} intensity={1.4} color="#6a4c9c" />
      <pointLight position={[4, -3, -2]} intensity={1} color="#00b4ff" />

      <Environment preset="city" />

      <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
        <Icosahedron ref={blob} args={[1.55, 6]}>
          <MeshDistortMaterial
            color="#f3eee4"
            distort={0.5}
            speed={1.6}
            roughness={0.05}
            metalness={1}
            envMapIntensity={1.6}
          />
        </Icosahedron>
      </Float>

      <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
        <TorusKnot ref={knot} args={[0.42, 0.12, 140, 16]} position={[2.4, 1.4, -1.5]}>
          <meshStandardMaterial
            color="#6a4c9c"
            metalness={0.3}
            roughness={0.25}
            emissive="#6a4c9c"
            emissiveIntensity={0.4}
          />
        </TorusKnot>
      </Float>

      <Float speed={1.6} rotationIntensity={0.6} floatIntensity={1}>
        <mesh position={[-2.6, -1.2, -0.8]}>
          <dodecahedronGeometry args={[0.45, 0]} />
          <meshStandardMaterial
            color="#39ff14"
            metalness={0.2}
            roughness={0.4}
            emissive="#39ff14"
            emissiveIntensity={0.25}
          />
        </mesh>
      </Float>

      <Sparkles count={80} scale={[8, 6, 4]} size={3} speed={0.4} color="#ffffff" />
      <ParticleField count={500} radius={7} size={0.035} color="#ffd0ff" parallax={0.5} />
    </group>
  );
}
