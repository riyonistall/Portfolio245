"use client";

import { useRef } from "react";
import { Section } from "@/components/ui/Section";
import { SceneView } from "@/components/three/SceneView";
import { SkillsScene } from "@/components/three/scenes/SkillsScene";
import { Reveal } from "@/components/motion/Reveal";
import { Sticker } from "@/components/ui/Sticker";
import { DoodleLayer } from "@/components/ui/DoodleLayer";
import {
  CheckMark,
  HeartSketch,
  PlusBurst,
  Spiral,
  StarSketch,
  ZigZag,
} from "@/components/ui/Doodles";
import { skills } from "@/data";

export function Skills() {
  const trackRef = useRef<HTMLDivElement>(null);
  return (
    <Section id="skills" trackRef={trackRef} className="bg-canvas">
      <SceneView trackRef={trackRef} className="absolute inset-0">
        <SkillsScene />
      </SceneView>

      <DoodleLayer
        spots={[
          {
            top: "8%",
            left: "4%",
            rotate: -10,
            node: <StarSketch size={70} color="var(--accent-2)" stroke={3.5} />,
          },
          {
            top: "20%",
            right: "6%",
            rotate: 12,
            node: <Spiral size={90} color="var(--accent)" stroke={3} />,
          },
          {
            top: "55%",
            right: "4%",
            rotate: -8,
            node: <CheckMark size={60} color="var(--accent-2)" stroke={4} />,
          },
          {
            bottom: "12%",
            left: "6%",
            rotate: 14,
            node: <HeartSketch size={60} color="var(--accent-3)" stroke={3} />,
          },
          {
            top: "45%",
            left: "48%",
            rotate: 0,
            node: <PlusBurst size={50} color="var(--accent-5)" stroke={3} />,
          },
          {
            bottom: "5%",
            right: "25%",
            rotate: -4,
            node: <ZigZag size={160} color="var(--accent-4)" stroke={3} />,
          },
        ]}
      />

      <div className="relative mx-auto max-w-[1600px]">
        <Reveal>
          <Sticker variant="cyan" rotate={-3} className="mb-6">
            ⚡ Toolkit
          </Sticker>
          <h2 className="font-display text-display tracking-tightest text-ink">
            What I reach for
            <span className="text-accent">.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, i) => (
            <Reveal key={g.group} delay={i * 0.05}>
              <div className="border-t-2 border-ink pt-6">
                <p className="text-xs font-mono uppercase tracking-widest text-ink-muted">
                  {g.group}
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-ink">
                  {g.items.map((item) => (
                    <li
                      key={item}
                      className="text-lg tracking-tight transition-colors hover:text-accent"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
