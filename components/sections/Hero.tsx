"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { SceneView } from "@/components/three/SceneView";
import { HeroScene } from "@/components/three/scenes/HeroScene";
import { WordsReveal } from "@/components/motion/WordsReveal";
import { Sticker, SpinningBadge } from "@/components/ui/Sticker";
import { DoodleLayer } from "@/components/ui/DoodleLayer";
import {
  ArrowScribble,
  HeartSketch,
  Lightning,
  PlusBurst,
  Spiral,
  StarSketch,
  SunBurst,
  ZigZag,
} from "@/components/ui/Doodles";
import { profile } from "@/data";

export function Hero() {
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <Section
      id="hero"
      trackRef={trackRef}
      className="min-h-[100svh] pt-32"
      ariaLabel="Introduction"
    >
      <SceneView trackRef={trackRef} className="absolute inset-0">
        <HeroScene />
      </SceneView>

      <DoodleLayer
        spots={[
          {
            top: "18%",
            left: "4%",
            rotate: -12,
            node: <StarSketch size={70} color="var(--accent)" stroke={3.5} />,
          },
          {
            top: "62%",
            left: "8%",
            rotate: 14,
            node: <Spiral size={90} color="var(--accent-3)" stroke={3} />,
          },
          {
            top: "12%",
            right: "8%",
            rotate: 10,
            node: <Lightning size={70} color="var(--accent-5)" stroke={3.5} />,
          },
          {
            top: "70%",
            right: "12%",
            rotate: -16,
            node: <SunBurst size={90} color="var(--accent-2)" stroke={3} />,
          },
          {
            top: "44%",
            left: "46%",
            rotate: -8,
            node: <PlusBurst size={50} color="var(--accent-4)" stroke={3} />,
          },
          {
            top: "82%",
            left: "38%",
            rotate: 6,
            node: <HeartSketch size={50} color="var(--accent)" stroke={3} />,
          },
          {
            top: "26%",
            left: "60%",
            rotate: -4,
            node: <ArrowScribble size={140} color="var(--accent-3)" stroke={3} />,
          },
          {
            bottom: "8%",
            left: "62%",
            rotate: 0,
            node: <ZigZag size={180} color="var(--accent)" stroke={3} />,
          },
        ]}
      />

      <div className="relative mx-auto flex max-w-[1600px] flex-col justify-end gap-12">
        <div className="flex flex-wrap items-center gap-3">
          <Sticker variant="lime" rotate={-3}>
            ✺ Open for Q3 ✺
          </Sticker>
          <Sticker variant="violet" rotate={2}>
            7 yrs · 5 countries
          </Sticker>
          <Sticker variant="cyan" rotate={-2}>
            Web · Mobile · AI · Web3
          </Sticker>
        </div>

        <h1 className="font-display text-hero font-medium leading-[0.85] tracking-tightest text-ink">
          <span className="block">
            <WordsReveal text="Built different," />
          </span>
          <span className="block">
            <WordsReveal text="shipped weird." />
          </span>
          <span className="mt-2 block text-accent">
            <WordsReveal text="Designed loud." />
          </span>
        </h1>

        <div className="grid items-end gap-12 md:grid-cols-[1.4fr_1fr_auto]">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-xl text-balance text-lg text-ink-muted sm:text-xl"
          >
            {profile.tagline}{" "}
            <span className="underline-marker text-ink">
              UI/UX-first, hands-on, allergic to fluff.
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="chunk-shadow inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-canvas transition-transform hover:-translate-y-0.5"
            >
              See the work →
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="chunk-shadow-accent inline-flex items-center gap-2 rounded-full border-2 border-ink bg-canvas px-6 py-3 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              ✺ Start something
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.8, type: "spring" }}
            className="hidden md:block"
          >
            <SpinningBadge text="DESIGN · BUILD · SHIP · REPEAT" />
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
