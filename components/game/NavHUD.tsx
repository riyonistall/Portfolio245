"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/store";
import { useNav } from "@/hooks/useNav";
import { levels } from "@/data/levels";
import { cn } from "@/lib/utils";

function getSRSupported() {
  if (typeof window === "undefined") return false;
  const w = window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown };
  return !!(w.SpeechRecognition ?? w.webkitSpeechRecognition);
}

export function NavHUD() {
  const currentIndex = useAppStore((s) => s.currentIndex);
  const voiceOn = useAppStore((s) => s.voiceOn);
  const voiceLast = useAppStore((s) => s.voiceLast);
  const setVoiceOn = useAppStore((s) => s.setVoiceOn);
  const gestureOn = useAppStore((s) => s.gestureOn);
  const gestureLast = useAppStore((s) => s.gestureLast);
  const setGestureOn = useAppStore((s) => s.setGestureOn);
  const hudOpen = useAppStore((s) => s.hudOpen);
  const setHudOpen = useAppStore((s) => s.setHudOpen);
  const { next, prev } = useNav();

  const level = levels[currentIndex];
  const total = levels.length;
  const srSupported = getSRSupported();

  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-50 -translate-x-1/2">
      <AnimatePresence mode="wait">
        {hudOpen ? (
          <motion.div
            key="full"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="pointer-events-auto flex max-w-[min(94vw,720px)] flex-col items-stretch gap-2 rounded-3xl border-2 border-ink bg-canvas/90 p-2 shadow-[6px_6px_0_var(--ink)] backdrop-blur-md"
          >
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-ink px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-canvas">
                LVL {String(currentIndex + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
              </span>
              <span className="rounded-full bg-canvas px-2 py-1.5 font-mono text-[10px] uppercase tracking-widest text-ink">
                {level.title}
              </span>
              <div className="flex flex-1 items-center gap-1">
                <button
                  type="button"
                  onClick={prev}
                  data-cursor="hover"
                  aria-label="Previous level"
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-canvas text-ink transition-transform hover:-translate-y-0.5"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={next}
                  data-cursor="hover"
                  aria-label="Next level"
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-ink text-canvas transition-transform hover:-translate-y-0.5"
                >
                  ↓
                </button>
              </div>

              <ToggleButton
                active={voiceOn}
                onClick={() => setVoiceOn(!voiceOn)}
                disabled={!srSupported}
                title={
                  srSupported
                    ? voiceOn
                      ? "Voice on"
                      : "Voice off"
                    : "Voice not supported"
                }
                color="var(--accent-2)"
              >
                {voiceOn ? "● MIC" : "MIC"}
              </ToggleButton>

              <ToggleButton
                active={gestureOn}
                onClick={() => setGestureOn(!gestureOn)}
                title={gestureOn ? "Camera on" : "Camera off"}
                color="var(--accent)"
              >
                {gestureOn ? "● CAM" : "CAM"}
              </ToggleButton>

              <button
                type="button"
                onClick={() => setHudOpen(false)}
                data-cursor="hover"
                aria-label="Hide nav"
                className="flex h-9 w-9 items-center justify-center rounded-full text-ink-muted hover:text-ink"
              >
                ✕
              </button>
            </div>

            {(voiceOn || gestureOn) && (
              <div className="flex flex-wrap gap-2 px-1 pb-1 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                {voiceOn && (
                  <span className="rounded-full bg-ink/[0.06] px-2 py-1">
                    🎙 {voiceLast || "listening…"}
                  </span>
                )}
                {gestureOn && (
                  <span className="rounded-full bg-ink/[0.06] px-2 py-1">
                    ✋ {gestureLast || "warming up…"}
                  </span>
                )}
                <span className="rounded-full bg-ink/[0.06] px-2 py-1">
                  keys: ↑↓ · N P · 1-5
                </span>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.button
            key="closed"
            type="button"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            onClick={() => setHudOpen(true)}
            data-cursor="hover"
            className="pointer-events-auto rounded-full border-2 border-ink bg-canvas px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-ink shadow-[4px_4px_0_var(--ink)]"
          >
            ⌃ Nav
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

function ToggleButton({
  active,
  onClick,
  disabled,
  title,
  color,
  children,
}: {
  active: boolean;
  onClick: () => void;
  disabled?: boolean;
  title: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      data-cursor="hover"
      className={cn(
        "rounded-full border-2 border-ink px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest transition-transform hover:-translate-y-0.5 disabled:opacity-40 disabled:hover:translate-y-0",
        active ? "text-canvas" : "bg-canvas text-ink",
      )}
      style={active ? { backgroundColor: color, color: "var(--ink)" } : undefined}
    >
      {children}
    </button>
  );
}
