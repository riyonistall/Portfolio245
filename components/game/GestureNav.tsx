"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useAppStore } from "@/store";
import { useNav } from "@/hooks/useNav";

interface Landmark {
  x: number;
  y: number;
  z: number;
}

type HandLandmarker = {
  detectForVideo: (
    video: HTMLVideoElement,
    timestamp: number,
  ) => { landmarks: Landmark[][]; handedness: { categoryName: string }[][] };
  close: () => void;
};

const SAMPLE_HZ = 18;
const LEFT_STABLE_FRAMES = 3;
const RIGHT_STABLE_FRAMES = 5;
const RIGHT_COOLDOWN_MS = 1500;
const PINCH_THRESHOLD = 0.055;
const CLICK_COOLDOWN_MS = 700;
const SCROLL_PX_PER_TICK = 34;

function dist(a: Landmark, b: Landmark): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy);
}

function fingerStates(lm: Landmark[]): boolean[] {
  if (lm.length < 21) return [false, false, false, false, false];
  const thumbExtended =
    dist(lm[4], lm[5]) > dist(lm[3], lm[5]) * 1.15;
  const tips = [8, 12, 16, 20];
  const pips = [6, 10, 14, 18];
  const others = tips.map((t, i) => lm[t].y < lm[pips[i]].y - 0.01);
  return [thumbExtended, ...others];
}

function countFingers(states: boolean[]): number {
  return states.filter(Boolean).length;
}

function rightPose(states: boolean[]): "five" | "thumbs_up" | "fist" | "other" {
  const all = states.every(Boolean);
  const none = states.every((s) => !s);
  if (all) return "five";
  if (none) return "fist";
  if (states[0] && !states[1] && !states[2] && !states[3] && !states[4])
    return "thumbs_up";
  return "other";
}

const LEFT_LABEL: Record<number, string> = {
  0: "✊ idle",
  1: "1 ⬇ scroll down",
  2: "2 ⬆ scroll up",
  3: "3 👆 click",
  4: "4 → next page",
  5: "5 ← prev page",
};

const RIGHT_POSE_LABEL: Record<string, string> = {
  five: "🖐 → top",
  thumbs_up: "👍 → bottom",
  fist: "✊ idle",
  other: "☝ cursor",
};

interface ClassifiedHands {
  left?: Landmark[];
  right?: Landmark[];
}

function classifyHands(
  landmarks: Landmark[][],
  handedness: { categoryName: string }[][],
): ClassifiedHands {
  if (!landmarks.length) return {};
  const labeled = landmarks.map((lm, i) => {
    const mp = handedness[i]?.[0]?.categoryName ?? "Right";
    const user = mp === "Left" ? "right" : "left";
    return { lm, user, wristX: lm[0].x };
  });
  if (labeled.length === 1) {
    return { [labeled[0].user]: labeled[0].lm } as ClassifiedHands;
  }
  if (labeled[0].user !== labeled[1].user) {
    return {
      left: labeled.find((l) => l.user === "left")?.lm,
      right: labeled.find((l) => l.user === "right")?.lm,
    };
  }
  // Same handedness label on both → fall back to position.
  // Raw landmarks are camera-perspective (NOT mirrored), so lower x = camera-left = user's right hand.
  const sorted = [...labeled].sort((a, b) => a.wristX - b.wristX);
  return { right: sorted[0].lm, left: sorted[1].lm };
}

function chargeDots(n: number, total: number): string {
  const filled = Math.max(0, Math.min(total, n));
  return "●".repeat(filled) + "○".repeat(total - filled);
}

function drawHand(
  ctx: CanvasRenderingContext2D,
  lm: Landmark[],
  w: number,
  h: number,
  stroke: string,
  tipColor: string,
  badge: string,
) {
  const connections: [number, number][] = [
    [0, 1], [1, 2], [2, 3], [3, 4],
    [0, 5], [5, 6], [6, 7], [7, 8],
    [5, 9], [9, 10], [10, 11], [11, 12],
    [9, 13], [13, 14], [14, 15], [15, 16],
    [13, 17], [17, 18], [18, 19], [19, 20],
    [0, 17],
  ];
  ctx.strokeStyle = stroke;
  ctx.fillStyle = stroke;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (const [a, b] of connections) {
    const pa = lm[a];
    const pb = lm[b];
    if (!pa || !pb) continue;
    ctx.moveTo((1 - pa.x) * w, pa.y * h);
    ctx.lineTo((1 - pb.x) * w, pb.y * h);
  }
  ctx.stroke();
  for (const p of lm) {
    ctx.beginPath();
    ctx.arc((1 - p.x) * w, p.y * h, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  if (lm[8]) {
    ctx.fillStyle = tipColor;
    ctx.beginPath();
    ctx.arc((1 - lm[8].x) * w, lm[8].y * h, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  if (lm[0]) {
    const wx = (1 - lm[0].x) * w;
    const wy = lm[0].y * h;
    ctx.fillStyle = "rgba(0,0,0,0.85)";
    ctx.beginPath();
    ctx.arc(wx, wy + 14, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = stroke;
    ctx.font = "bold 11px ui-monospace, SFMono-Regular, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(badge, wx, wy + 14);
  }
}

interface LiveStat {
  left: number | null;
  leftCommitted: number;
  leftCharge: number;
  right: string | null;
  rightCharge: number;
  scrollVel: number;
}

export function GestureNav() {
  const gestureOn = useAppStore((s) => s.gestureOn);
  const setGestureOn = useAppStore((s) => s.setGestureOn);
  const setGestureLast = useAppStore((s) => s.setGestureLast);
  const setHandPointer = useAppStore((s) => s.setHandPointer);
  const pathname = usePathname();
  const handDisabled = pathname === "/chess";
  const { next, prev } = useNav();

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const landmarkerRef = useRef<HandLandmarker | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number>(0);

  const leftStableRef = useRef<number>(0);
  const leftLastRef = useRef<number>(-1);
  const leftCommittedRef = useRef<number>(-1);
  const leftFiredRef = useRef<boolean>(false);

  const rightStableRef = useRef<number>(0);
  const rightLastRef = useRef<string>("");
  const rightCooldownRef = useRef<number>(0);

  const pinchPrevRef = useRef<boolean>(false);
  const clickCooldownRef = useRef<number>(0);
  const lastPointerRef = useRef<{ x: number; y: number }>({
    x: typeof window !== "undefined" ? window.innerWidth / 2 : 0,
    y: typeof window !== "undefined" ? window.innerHeight / 2 : 0,
  });
  const handsCountRef = useRef<number>(0);

  const [error, setError] = useState<string | null>(null);
  const [stat, setStat] = useState<LiveStat>({
    left: null,
    leftCommitted: -1,
    leftCharge: 0,
    right: null,
    rightCharge: 0,
    scrollVel: 0,
  });

  const drawAll = useCallback(
    (left: Landmark[] | undefined, right: Landmark[] | undefined, pinching: boolean) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      if (left)
        drawHand(ctx, left, w, h, "rgba(198,255,0,0.95)", "rgba(255,230,0,1)", "L");
      if (right) {
        const stroke = pinching ? "rgba(198,255,0,0.95)" : "rgba(255,60,172,0.95)";
        drawHand(ctx, right, w, h, stroke, "rgba(126,247,255,1)", "R");
      }
    },
    [],
  );

  const dispatchClick = useCallback(
    (x: number, y: number) => {
      if (handDisabled) return;
      const el = document.elementFromPoint(x, y);
      if (!el) return;
      if (typeof (el as HTMLElement).click === "function") {
        (el as HTMLElement).click();
        return;
      }
      const opts = {
        bubbles: true,
        cancelable: true,
        view: window,
        clientX: x,
        clientY: y,
      };
      el.dispatchEvent(new MouseEvent("mousedown", opts));
      el.dispatchEvent(new MouseEvent("mouseup", opts));
      el.dispatchEvent(new MouseEvent("click", opts));
    },
    [handDisabled],
  );

  useEffect(() => {
    if (!gestureOn) {
      cancelAnimationFrame(rafRef.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
      landmarkerRef.current?.close();
      landmarkerRef.current = null;
      leftStableRef.current = 0;
      leftLastRef.current = -1;
      leftCommittedRef.current = -1;
      leftFiredRef.current = false;
      rightStableRef.current = 0;
      rightLastRef.current = "";
      pinchPrevRef.current = false;
      handsCountRef.current = 0;
      setHandPointer({ visible: false, x: 0, y: 0, pinching: false });
      setStat({
        left: null,
        leftCommitted: -1,
        leftCharge: 0,
        right: null,
        rightCharge: 0,
        scrollVel: 0,
      });
      return;
    }

    let cancelled = false;
    setError(null);
    setGestureLast("loading hand model…");

    (async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 640, height: 480, facingMode: "user" },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        const video = videoRef.current;
        if (!video) return;
        video.srcObject = stream;
        await video.play();

        const vision = await import("@mediapipe/tasks-vision");
        if (cancelled) return;
        const filesetResolver = await vision.FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm",
        );
        const makeLandmarker = (delegate: "GPU" | "CPU") =>
          vision.HandLandmarker.createFromOptions(filesetResolver, {
            baseOptions: {
              modelAssetPath:
                "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
              delegate,
            },
            runningMode: "VIDEO",
            numHands: 2,
            minHandDetectionConfidence: 0.3,
            minHandPresenceConfidence: 0.3,
            minTrackingConfidence: 0.3,
          });
        let landmarker: HandLandmarker;
        let usingDelegate: "GPU" | "CPU" = "GPU";
        try {
          landmarker = (await makeLandmarker("GPU")) as unknown as HandLandmarker;
        } catch {
          landmarker = (await makeLandmarker("CPU")) as unknown as HandLandmarker;
          usingDelegate = "CPU";
        }
        if (cancelled) {
          landmarker.close();
          return;
        }
        landmarkerRef.current = landmarker;
        setGestureLast("L=control · R=cursor");

        let last = 0;
        const interval = 1000 / SAMPLE_HZ;
        let emptyFrames = 0;
        let cpuFallbackTried = false;
        const loop = () => {
          rafRef.current = requestAnimationFrame(loop);
          const now = performance.now();
          if (now - last < interval) return;
          last = now;
          if (!videoRef.current || videoRef.current.readyState < 2) return;

          const result = landmarkerRef.current!.detectForVideo(videoRef.current, now);
          const hands: Landmark[][] = result.landmarks ?? [];
          const handedness = result.handedness ?? [];

          // Runtime fallback: GPU delegate sometimes "succeeds" creation but never infers.
          // If we get nothing for ~3s while on GPU, swap to CPU once.
          if (hands.length === 0) {
            emptyFrames += 1;
            if (
              !cpuFallbackTried &&
              usingDelegate === "GPU" &&
              emptyFrames > SAMPLE_HZ * 3
            ) {
              cpuFallbackTried = true;
              setGestureLast("retrying on CPU…");
              makeLandmarker("CPU")
                .then((cpu) => {
                  if (cancelled) {
                    (cpu as unknown as HandLandmarker).close();
                    return;
                  }
                  landmarkerRef.current?.close();
                  landmarkerRef.current = cpu as unknown as HandLandmarker;
                  usingDelegate = "CPU";
                  emptyFrames = 0;
                  setGestureLast("L=control · R=cursor (CPU)");
                })
                .catch(() => {});
            }
          } else {
            emptyFrames = 0;
          }
          const { left, right } = classifyHands(hands, handedness);

          const totalNum = (left ? 1 : 0) + (right ? 1 : 0);
          if (totalNum !== handsCountRef.current) {
            leftStableRef.current = 0;
            leftLastRef.current = -1;
            leftCommittedRef.current = -1;
            leftFiredRef.current = false;
            rightStableRef.current = 0;
            rightLastRef.current = "";
          }
          handsCountRef.current = totalNum;

          if (totalNum === 0) {
            const ctx = canvasRef.current?.getContext("2d");
            if (ctx && canvasRef.current) {
              ctx.clearRect(
                0,
                0,
                canvasRef.current.width,
                canvasRef.current.height,
              );
            }
            pinchPrevRef.current = false;
            setHandPointer({ visible: false, x: 0, y: 0, pinching: false });
            setStat({
              left: null,
              leftCommitted: -1,
              leftCharge: 0,
              right: null,
              rightCharge: 0,
              scrollVel: 0,
            });
            return;
          }

          // ===== RIGHT HAND: cursor + pinch click + meta poses =====
          let pinching = false;
          if (right) {
            const screenX = (1 - right[8].x) * window.innerWidth;
            const screenY = right[8].y * window.innerHeight;
            const pinchDist = dist(right[4], right[8]);
            pinching = pinchDist < PINCH_THRESHOLD;
            lastPointerRef.current = { x: screenX, y: screenY };
            setHandPointer({
              visible: true,
              x: screenX,
              y: screenY,
              pinching,
            });

            // Pinch click — rising edge
            if (
              pinching &&
              !pinchPrevRef.current &&
              now - clickCooldownRef.current > CLICK_COOLDOWN_MS
            ) {
              clickCooldownRef.current = now;
              dispatchClick(screenX, screenY);
            }
            pinchPrevRef.current = pinching;

            // Meta poses (one-shot, only when not pinching/clicking)
            if (!pinching && now - clickCooldownRef.current > 250) {
              const states = fingerStates(right);
              const pose = rightPose(states);
              const key = `R:${pose}`;
              if (key === rightLastRef.current) {
                rightStableRef.current += 1;
              } else {
                rightStableRef.current = 1;
                rightLastRef.current = key;
              }
              if (
                rightStableRef.current >= RIGHT_STABLE_FRAMES &&
                now - rightCooldownRef.current > RIGHT_COOLDOWN_MS
              ) {
                if (pose === "five") {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                  rightCooldownRef.current = now;
                } else if (pose === "thumbs_up") {
                  window.scrollTo({
                    top: document.body.scrollHeight,
                    behavior: "smooth",
                  });
                  rightCooldownRef.current = now;
                }
              }
            }
          } else {
            setHandPointer({ visible: false, x: 0, y: 0, pinching: false });
            pinchPrevRef.current = false;
            rightStableRef.current = 0;
            rightLastRef.current = "";
          }

          // ===== LEFT HAND: control panel =====
          let scrollVel = 0;
          if (left) {
            const states = fingerStates(left);
            const count = countFingers(states);

            if (count === leftLastRef.current) {
              leftStableRef.current += 1;
            } else {
              leftStableRef.current = 1;
              leftLastRef.current = count;
            }

            if (leftStableRef.current >= LEFT_STABLE_FRAMES) {
              const stableCount = leftLastRef.current;
              if (stableCount !== leftCommittedRef.current) {
                leftCommittedRef.current = stableCount;
                leftFiredRef.current = false;
              }

              const sc = leftCommittedRef.current;
              // Continuous scroll for 1 / 2
              if (sc === 1) {
                window.scrollBy(0, SCROLL_PX_PER_TICK);
                scrollVel = SCROLL_PX_PER_TICK;
              } else if (sc === 2) {
                window.scrollBy(0, -SCROLL_PX_PER_TICK);
                scrollVel = -SCROLL_PX_PER_TICK;
              }

              // One-shot for 3 / 4 / 5 (rising edge)
              if (!leftFiredRef.current) {
                if (sc === 3) {
                  const p = lastPointerRef.current;
                  dispatchClick(p.x, p.y);
                  leftFiredRef.current = true;
                } else if (sc === 4) {
                  next();
                  leftFiredRef.current = true;
                } else if (sc === 5) {
                  prev();
                  leftFiredRef.current = true;
                }
              }
            }
          } else {
            leftStableRef.current = 0;
            leftLastRef.current = -1;
            leftCommittedRef.current = -1;
            leftFiredRef.current = false;
          }

          drawAll(left, right, pinching);

          // Live stats for UI
          const leftCount = left ? countFingers(fingerStates(left)) : null;
          const rightP = right ? rightPose(fingerStates(right)) : null;
          setStat({
            left: leftCount,
            leftCommitted: leftCommittedRef.current,
            leftCharge: leftStableRef.current,
            right: rightP,
            rightCharge: rightStableRef.current,
            scrollVel,
          });
          setGestureLast(
            `L=${leftCount ?? "—"}${
              leftCommittedRef.current >= 0
                ? ` (${LEFT_LABEL[leftCommittedRef.current] ?? "?"})`
                : ""
            } · R=${rightP ? RIGHT_POSE_LABEL[rightP] ?? rightP : "—"}`,
          );
        };
        rafRef.current = requestAnimationFrame(loop);
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : "camera unavailable";
        setError(msg);
        setGestureLast(msg);
        setGestureOn(false);
      }
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafRef.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
      landmarkerRef.current?.close();
      landmarkerRef.current = null;
      setHandPointer({ visible: false, x: 0, y: 0, pinching: false });
    };
  }, [
    gestureOn,
    setHandPointer,
    setGestureLast,
    setGestureOn,
    drawAll,
    dispatchClick,
    next,
    prev,
  ]);

  if (!gestureOn) return null;

  return (
    <div className="pointer-events-auto fixed bottom-24 right-5 z-40 w-[300px] overflow-hidden rounded-2xl border-2 border-ink bg-ink shadow-[6px_6px_0_var(--accent)]">
      <div className="relative aspect-[4/3] w-full bg-ink">
        <video
          ref={videoRef}
          playsInline
          muted
          className="absolute inset-0 h-full w-full -scale-x-100 object-cover"
        />
        <canvas
          ref={canvasRef}
          width={300}
          height={225}
          className="absolute inset-0 h-full w-full"
        />

        {/* Top row: live badge + live status pills */}
        <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
          <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-canvas">
            ● Live
          </span>
          <div className="flex flex-col items-end gap-1 font-mono text-[10px] uppercase tracking-widest">
            <span
              className="rounded-full px-2 py-0.5 shadow-[2px_2px_0_rgba(0,0,0,0.6)]"
              style={{
                background:
                  stat.left !== null ? "var(--accent-2)" : "rgba(0,0,0,0.6)",
                color: stat.left !== null ? "var(--ink)" : "var(--canvas)",
              }}
            >
              L: {stat.left !== null
                ? LEFT_LABEL[stat.left] ?? `${stat.left}`
                : "—"}
            </span>
            <span
              className="rounded-full px-2 py-0.5 shadow-[2px_2px_0_rgba(0,0,0,0.6)]"
              style={{
                background: stat.right ? "var(--accent)" : "rgba(0,0,0,0.6)",
                color: "var(--canvas)",
              }}
            >
              R: {stat.right
                ? RIGHT_POSE_LABEL[stat.right] ?? stat.right
                : "—"}
            </span>
          </div>
        </div>

        {/* Scroll indicator */}
        {stat.scrollVel !== 0 && (
          <span className="absolute right-2 top-[60px] rounded-full bg-canvas/95 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-ink shadow-[2px_2px_0_var(--ink)]">
            {stat.scrollVel > 0 ? "scrolling ⬇" : "scrolling ⬆"}
          </span>
        )}

        {/* Cheat sheet — always visible inside the cam */}
        <div className="absolute inset-x-0 bottom-0 space-y-0.5 bg-ink/85 px-2.5 py-2 font-mono text-[10px] uppercase leading-snug tracking-wider text-canvas backdrop-blur-sm">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span
              className="rounded-sm px-1 text-ink"
              style={{ background: "var(--accent-2)" }}
            >
              L
            </span>
            <span>1⬇ · 2⬆ · 3👆 click · 4 next · 5 prev</span>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span
              className="rounded-sm px-1 text-canvas"
              style={{ background: "var(--accent)" }}
            >
              R
            </span>
            <span>☝ cursor · 👌 click · 🖐 top · 👍 bottom</span>
          </div>
          {error ? (
            <div className="pt-1 text-[9px] text-accent">⚠ {error}</div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
