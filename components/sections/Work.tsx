"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { SceneView } from "@/components/three/SceneView";
import { WorkScene } from "@/components/three/scenes/WorkScene";
import { Sticker } from "@/components/ui/Sticker";
import { DoodleLayer } from "@/components/ui/DoodleLayer";
import {
  ArrowScribble,
  DotGrid,
  Lightning,
  PlusBurst,
  Spiral,
  StarSketch,
} from "@/components/ui/Doodles";
import { useAppStore } from "@/store";
import type { Project } from "@/types/resume";

interface WorkProps {
  projects: Project[];
}

export function Work({ projects }: WorkProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const setHovered = useAppStore((s) => s.setHoveredProject);

  return (
    <Section
      id="work"
      trackRef={trackRef}
      className="bg-canvas"
      ariaLabel="Selected work"
    >
      <SceneView trackRef={trackRef} className="absolute inset-0">
        <WorkScene />
      </SceneView>

      <DoodleLayer
        spots={[
          {
            top: "8%",
            right: "4%",
            rotate: 14,
            node: <StarSketch size={80} color="var(--accent-5)" stroke={3.5} />,
          },
          {
            top: "30%",
            left: "2%",
            rotate: -10,
            node: <Spiral size={90} color="var(--accent)" stroke={3} />,
          },
          {
            top: "55%",
            right: "2%",
            rotate: 18,
            node: <Lightning size={70} color="var(--accent-3)" stroke={3.5} />,
          },
          {
            bottom: "15%",
            left: "3%",
            rotate: -12,
            node: <DotGrid size={90} color="var(--accent-4)" stroke={2} />,
          },
          {
            top: "75%",
            right: "8%",
            rotate: 4,
            node: <PlusBurst size={50} color="var(--accent-2)" stroke={3} />,
          },
          {
            bottom: "5%",
            left: "40%",
            rotate: -2,
            node: <ArrowScribble size={140} color="var(--accent-3)" stroke={3} />,
          },
        ]}
      />

      <div className="relative mx-auto max-w-[1600px]">
        <div className="mb-12 flex items-end justify-between gap-8">
          <div>
            <Sticker variant="violet" rotate={-3} className="mb-4">
              ✦ Selected work
            </Sticker>
            <h2 className="font-display text-display tracking-tightest text-ink">
              Brands I&rsquo;ve helped{" "}
              <span className="underline-marker">ship</span>.
            </h2>
          </div>
          <Link
            href="/work"
            className="hidden text-sm text-ink-muted underline-offset-4 hover:text-ink hover:underline sm:inline"
          >
            All projects →
          </Link>
        </div>

        <ul
          className="divide-y divide-ink/10 border-y border-ink/10"
          onMouseLeave={() => setHovered(null)}
        >
          {projects.map((p, i) => (
            <ProjectRow key={p.slug} project={p} index={i} />
          ))}
        </ul>
      </div>
    </Section>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const setHovered = useAppStore((s) => s.setHoveredProject);
  const rowClassName =
    "group flex flex-col gap-3 py-7 transition-colors sm:grid sm:grid-cols-[60px_1.4fr_1.2fr_auto] sm:items-center sm:gap-8";
  const handlers = {
    onMouseEnter: () => setHovered(project.slug),
    onFocus: () => setHovered(project.slug),
  };
  const inner = (
    <>
      <span className="font-mono text-xs text-ink-muted">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="flex items-baseline gap-4">
        <span
          aria-hidden
          className="hidden h-2 w-2 rounded-full sm:inline-block"
          style={{ background: project.accent ?? "var(--accent)" }}
        />
        <h3 className="font-display text-3xl tracking-tightest text-ink transition-colors group-hover:text-accent sm:text-5xl">
          {project.title}
        </h3>
      </div>
      <p className="text-ink-muted">{project.summary}</p>
      <div aria-hidden />
    </>
  );
  return (
    <motion.li
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15% 0px" }}
      transition={{ duration: 0.6, delay: index * 0.04 }}
    >
      {project.url ? (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          {...handlers}
          className={rowClassName}
        >
          {inner}
        </a>
      ) : (
        <Link href={`/work/${project.slug}`} {...handlers} className={rowClassName}>
          {inner}
        </Link>
      )}
    </motion.li>
  );
}
