"use client";

import { useRef } from "react";
import { Section } from "@/components/ui/Section";
import { SceneView } from "@/components/three/SceneView";
import { ContactScene } from "@/components/three/scenes/ContactScene";
import { Reveal } from "@/components/motion/Reveal";
import { Sticker } from "@/components/ui/Sticker";
import { DoodleLayer } from "@/components/ui/DoodleLayer";
import {
  ArrowScribble,
  HeartSketch,
  Lightning,
  Smiley,
  StarSketch,
  SunBurst,
} from "@/components/ui/Doodles";
import { profile } from "@/data";

export function Contact() {
  const trackRef = useRef<HTMLDivElement>(null);
  return (
    <Section
      id="contact"
      trackRef={trackRef}
      className="min-h-[80svh] bg-canvas"
      ariaLabel="Contact"
    >
      <SceneView trackRef={trackRef} className="absolute inset-0">
        <ContactScene />
      </SceneView>

      <DoodleLayer
        spots={[
          {
            top: "10%",
            left: "4%",
            rotate: -14,
            node: <SunBurst size={100} color="var(--accent-5)" stroke={3.5} />,
          },
          {
            top: "20%",
            right: "8%",
            rotate: 12,
            node: <HeartSketch size={70} color="var(--accent)" stroke={3} />,
          },
          {
            bottom: "30%",
            right: "12%",
            rotate: -8,
            node: <Smiley size={90} color="var(--accent-3)" stroke={3} />,
          },
          {
            bottom: "10%",
            left: "10%",
            rotate: 16,
            node: <Lightning size={70} color="var(--accent-2)" stroke={3.5} />,
          },
          {
            top: "60%",
            left: "40%",
            rotate: -4,
            node: <StarSketch size={50} color="var(--accent-4)" stroke={3} />,
          },
          {
            bottom: "5%",
            right: "30%",
            rotate: 4,
            node: <ArrowScribble size={140} color="var(--accent)" stroke={3} />,
          },
        ]}
      />

      <div className="relative mx-auto flex max-w-[1600px] flex-col items-start gap-10">
        <Reveal>
          <Sticker variant="yellow" rotate={-4}>
            ☎ Contact
          </Sticker>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="max-w-5xl font-display text-hero font-medium leading-[0.9] tracking-tightest text-ink">
            Let&rsquo;s build something{" "}
            <span className="squiggle text-accent">strange.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-3 font-display text-2xl tracking-tightest text-ink underline-offset-4 hover:underline sm:text-4xl"
          >
            {profile.email}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="flex flex-wrap items-center gap-2 text-ink-muted">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-ink/20 px-4 py-2 text-sm transition-colors hover:border-ink/60 hover:text-ink"
              >
                {s.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
