"use client";

import { useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  MeshDistortMaterial,
  Sparkles,
  Sphere,
} from "@react-three/drei";
import { useRef } from "react";
import { Group, Mesh } from "three";
import { useAppStore } from "@/store";

export function ContactScene() {
  const group = useRef<Group>(null);
  const blob = useRef<Mesh>(null);
  const cursor = useAppStore((s) => s.cursor);

  useFrame((state, delta) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.rotation.y += delta * 0.18;
    group.current.position.y = Math.sin(t * 0.5) * 0.2;
    if (blob.current) {
      const tx = (cursor.x - 0.5) * 1.2;
      const ty = -(cursor.y - 0.5) * 0.8;
      blob.current.position.x +=
        (tx - blob.current.position.x) * Math.min(1, delta * 2);
      blob.current.position.y +=
        (ty - blob.current.position.y) * Math.min(1, delta * 2);
    }
  });

  return (
    <group ref={group}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[2, 3, 4]} intensity={1.3} />
      <pointLight position={[-2, -1, 3]} intensity={1.2} color="#ff7a45" />
      <Environment preset="sunset" />

      <Float speed={1.2} floatIntensity={1.5} rotationIntensity={0.5}>
        <Sphere ref={blob} args={[1.55, 96, 96]}>
          <MeshDistortMaterial
            color="#6a4c9c"
            distort={0.6}
            speed={1.8}
            roughness={0.1}
            metalness={0.7}
            envMapIntensity={1.4}
          />
        </Sphere>
      </Float>

      <Sparkles count={120} scale={[10, 6, 5]} size={4} speed={0.5} color="#ffffff" />
    </group>
  );
}
