"use client";

import { Environment } from "@react-three/drei";
import { WaveGrid } from "../primitives/WaveGrid";
import { ParticleField } from "../primitives/ParticleField";

export function SkillsScene() {
  return (
    <group>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={1} />
      <pointLight position={[-2, 2, 3]} intensity={1} color="#00b4ff" />
      <Environment preset="night" />

      <WaveGrid sectionId="skills" color="#6a4c9c" amplitude={0.7} />
      <ParticleField count={250} radius={6} size={0.025} color="#ffffff" parallax={0.3} />
    </group>
  );
}
