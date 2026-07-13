"use client";

import { useRef } from "react";
import { Section } from "@/components/ui/Section";
import { SceneView } from "@/components/three/SceneView";
import { AboutScene } from "@/components/three/scenes/AboutScene";
import { Reveal } from "@/components/motion/Reveal";
import { Sticker } from "@/components/ui/Sticker";
import { DoodleLayer } from "@/components/ui/DoodleLayer";
import {
  CheckMark,
  CloudDoodle,
  Crown,
  EyeDoodle,
  FlowerDoodle,
  ScribbleUnderline,
  Smiley,
} from "@/components/ui/Doodles";
import { profile, awards, education } from "@/data";

export function About() {
  const trackRef = useRef<HTMLDivElement>(null);
  return (
    <Section id="about" trackRef={trackRef} className="bg-canvas">
      <SceneView trackRef={trackRef} className="absolute inset-0">
        <AboutScene />
      </SceneView>

      <DoodleLayer
        spots={[
          {
            top: "10%",
            left: "2%",
            rotate: -10,
            node: <Crown size={90} color="var(--accent-5)" stroke={3.5} />,
          },
          {
            top: "30%",
            right: "6%",
            rotate: 12,
            node: <Smiley size={70} color="var(--accent-3)" stroke={3} />,
          },
          {
            bottom: "20%",
            right: "4%",
            rotate: -8,
            node: <EyeDoodle size={90} color="var(--accent)" stroke={3} />,
          },
          {
            bottom: "10%",
            left: "6%",
            rotate: 8,
            node: <FlowerDoodle size={70} color="var(--accent-2)" stroke={3} />,
          },
          {
            top: "62%",
            left: "44%",
            rotate: -6,
            node: <CloudDoodle size={100} color="var(--accent-4)" stroke={3} />,
          },
          {
            top: "20%",
            left: "44%",
            rotate: 6,
            node: <CheckMark size={60} color="var(--accent-2)" stroke={4} />,
          },
          {
            bottom: "40%",
            left: "30%",
            rotate: -4,
            node: <ScribbleUnderline size={140} color="var(--accent)" stroke={3} />,
          },
        ]}
      />

      <div className="relative mx-auto grid max-w-[1600px] gap-16 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <Sticker variant="lime" rotate={-4} className="mb-6">
            ★ About
          </Sticker>
          <h2 className="font-display text-display tracking-tightest text-ink">
            Designer who codes.
            <br />
            <span className="squiggle">Engineer who ships.</span>
          </h2>
        </Reveal>

        <div className="space-y-10">
          <Reveal delay={0.1}>
            <p className="text-balance text-lg text-ink/85 sm:text-xl">
              {profile.bio}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-ink-muted">
              I land clients via cold outreach, networking, email, and ads —
              tailored, never spray-and-pray. I lean on{" "}
              <span className="underline-marker text-ink">
                lead-gen tools
              </span>{" "}
              and selective outsourcing so the hands-on work stays mine.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div>
              <p className="mb-3 text-xs font-mono uppercase tracking-widest text-ink-muted">
                ✺ Recognition
              </p>
              <ul className="space-y-2 text-ink">
                {awards.map((a) => (
                  <li key={a} className="flex items-start gap-3">
                    <span aria-hidden className="mt-2 h-1 w-3 bg-accent" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div>
              <p className="mb-3 text-xs font-mono uppercase tracking-widest text-ink-muted">
                ☉ Education
              </p>
              {education.map((e) => (
                <div key={e.institution} className="space-y-1 text-ink">
                  <p className="font-medium">{e.degree}</p>
                  <p className="text-ink-muted">
                    {e.institution} · {e.location}
                  </p>
                  <p className="text-sm text-ink-muted">
                    {e.start.slice(0, 4)} — {e.end ? e.end.slice(0, 4) : "Present"}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.5}>
            <div className="flex flex-wrap gap-2">
              <Sticker rotate={-2}>Web</Sticker>
              <Sticker variant="cyan" rotate={1}>Mobile</Sticker>
              <Sticker variant="violet" rotate={-1}>AI</Sticker>
              <Sticker variant="yellow" rotate={2}>Web3</Sticker>
              <Sticker variant="lime" rotate={-2}>UI/UX</Sticker>
              <Sticker rotate={1}>Cybersecurity</Sticker>
              <Sticker variant="violet" rotate={-3}>Product</Sticker>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
