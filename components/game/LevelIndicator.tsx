"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import { useAppStore } from "@/store";
import { levels } from "@/data/levels";
import { useNav } from "@/hooks/useNav";

export function LevelIndicator() {
  const currentIndex = useAppStore((s) => s.currentIndex);
  const setCurrentIndex = useAppStore((s) => s.setCurrentIndex);
  const activeScene = useAppStore((s) => s.activeScene);
  const { goIndex } = useNav();

  useEffect(() => {
    if (!activeScene) return;
    const idx = levels.findIndex((l) => l.id === activeScene);
    if (idx >= 0) setCurrentIndex(idx);
  }, [activeScene, setCurrentIndex]);

  return (
    <aside
      aria-label="Level navigation"
      className="pointer-events-auto fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 sm:block"
    >
      <ol className="flex flex-col items-end gap-3">
        {levels.map((l, i) => {
          const active = i === currentIndex;
          return (
            <li key={l.id}>
              <button
                type="button"
                onClick={() => goIndex(i)}
                className="group relative flex items-center gap-3"
                aria-label={`Go to ${l.title}`}
                aria-current={active ? "true" : undefined}
                data-cursor="hover"
              >
                <span
                  className={`whitespace-nowrap rounded-full bg-ink/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-canvas opacity-0 backdrop-blur transition-opacity ${
                    active
                      ? "opacity-100"
                      : "group-hover:opacity-100 group-focus:opacity-100"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")} · {l.title}
                </span>
                <motion.span
                  layout
                  className="block rounded-full"
                  animate={{
                    width: active ? 28 : 10,
                    height: 10,
                    backgroundColor: active
                      ? "var(--accent)"
                      : "var(--ink)",
                  }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                />
              </button>
            </li>
          );
        })}
      </ol>
    </aside>
  );
}
