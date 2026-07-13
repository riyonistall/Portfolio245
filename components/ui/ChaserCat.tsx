"use client";

import { useEffect, useRef, useState } from "react";

type Mood = "chasing" | "pouncing" | "caught" | "sleeping";

const CATCH_DIST = 36;
const WAKE_DIST = 90;
const POUNCE_DIST = 150;
const SLEEP_AFTER_MS = 4000;

// golden tabby palette
const FUR = "#EDA345";
const FUR_DARK = "#C97B2A";
const CREAM = "#FFF2DC";
const EAR_PINK = "#F6AC9F";
const NOSE = "#DE7566";
const EYE = "#3A2A18";

export function ChaserCat() {
  const catRef = useRef<HTMLDivElement>(null);
  const spriteRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mood, setMood] = useState<Mood>("caught");
  const moodRef = useRef<Mood>("caught");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setEnabled(true);

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { x: -80, y: window.innerHeight * 0.7 };
    let facing = 1;
    let tilt = 0;
    let caughtAt = performance.now();
    let pounceUntil = 0;
    let last = performance.now();

    const setMoodBoth = (m: Mood) => {
      if (moodRef.current !== m) {
        moodRef.current = m;
        setMood(m);
      }
    };

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };

    let raf = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const dx = target.x - pos.x;
      const dy = target.y - pos.y;
      const dist = Math.hypot(dx, dy);
      const mood = moodRef.current;
      let running = false;

      if (mood === "caught" || mood === "sleeping") {
        if (dist > WAKE_DIST) {
          setMoodBoth("chasing");
        } else if (mood === "caught" && now - caughtAt > SLEEP_AFTER_MS) {
          setMoodBoth("sleeping");
        }
      } else {
        running = true;
        // Chase: sprint when far, slow down on approach, lunge at the end.
        let speed = Math.min(560, Math.max(90, dist * 2.4));
        if (dist < POUNCE_DIST && now > pounceUntil) {
          pounceUntil = now + 260;
          setMoodBoth("pouncing");
        }
        if (now < pounceUntil) speed *= 1.9;
        else if (mood === "pouncing") setMoodBoth("chasing");

        const step = Math.min(dist, speed * dt);
        if (dist > 0.5) {
          pos.x += (dx / dist) * step;
          pos.y += (dy / dist) * step;
          if (Math.abs(dx) > 2) facing = dx > 0 ? 1 : -1;
        }
        if (dist <= CATCH_DIST) {
          caughtAt = now;
          setMoodBoth("caught");
        }
      }

      if (catRef.current) {
        catRef.current.style.transform = `translate3d(${pos.x - 42}px, ${pos.y - 34}px, 0)`;
      }
      if (spriteRef.current) {
        // lean into the direction of travel + gallop bob + pounce stretch
        const targetTilt = running
          ? Math.max(-18, Math.min(18, (Math.atan2(dy, Math.abs(dx)) * 180) / Math.PI * 0.45))
          : 0;
        tilt += (targetTilt - tilt) * Math.min(1, dt * 12);
        const bob = running ? Math.sin(now / 52) * 2.6 : 0;
        const pounce = moodRef.current === "pouncing";
        spriteRef.current.style.transform =
          `scaleX(${facing}) rotate(${tilt.toFixed(2)}deg) translateY(${bob.toFixed(2)}px)` +
          (pounce ? " scale(1.1, 0.88)" : "");
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  const running = mood === "chasing" || mood === "pouncing";

  return (
    <div
      ref={catRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[105] will-change-transform"
    >
      {/* emote bubble */}
      <div
        className={`absolute -top-4 left-1/2 -translate-x-1/2 text-sm transition-opacity duration-300 ${
          mood === "caught" ? "animate-pulse opacity-100" : mood === "sleeping" ? "cat-zz opacity-100" : "opacity-0"
        }`}
      >
        {mood === "sleeping" ? "💤" : "❤️"}
      </div>

      {/* ground shadow */}
      <div
        className="absolute left-1/2 h-[7px] w-12 -translate-x-1/2 rounded-full bg-black/10 blur-[2px] transition-transform duration-200"
        style={{ top: 58, transform: `translateX(-50%) scaleX(${running ? 1.15 : 1})` }}
      />

      <div ref={spriteRef} className="will-change-transform">
        {running ? (
          <RunningCat pouncing={mood === "pouncing"} />
        ) : mood === "sleeping" ? (
          <SleepingCat />
        ) : (
          <SittingCat />
        )}
      </div>
    </div>
  );
}

/* ---------- poses (all face right, viewBox 0 0 84 64, ground ≈ y58) ---------- */

function RunningCat({ pouncing }: { pouncing: boolean }) {
  return (
    <svg width="84" height="64" viewBox="0 0 84 64" fill="none">
      {/* tail streaming behind */}
      <path
        d="M15 32 C 5 30, 1 20, 8 13"
        stroke={FUR}
        strokeWidth="6"
        strokeLinecap="round"
        className="cat-part cat-tail-run"
      />
      <path d="M9.5 16.5 C 7.5 15, 7 14, 8 13" stroke={FUR_DARK} strokeWidth="6" strokeLinecap="round" className="cat-part cat-tail-run" />

      {/* far legs (darker) */}
      <rect x="20" y="40" width="6" height="17" rx="3" fill={FUR_DARK} className="cat-part cat-gallop-b" />
      <rect x="48" y="40" width="6" height="17" rx="3" fill={FUR_DARK} className="cat-part cat-gallop-a" />

      {/* body */}
      <ellipse cx="38" cy="36" rx="25" ry="12.5" fill={FUR} />
      {/* belly */}
      <ellipse cx="38" cy="42" rx="16" ry="5.5" fill={CREAM} />
      {/* tabby stripes */}
      <g stroke={FUR_DARK} strokeWidth="3" strokeLinecap="round" opacity="0.85">
        <path d="M28 26 q 2 5 0 9" />
        <path d="M36 25 q 2 5.5 0 10" />
        <path d="M44 25.5 q 2 5 0 9" />
      </g>

      {/* near legs */}
      <rect x="27" y="41" width="6.5" height="17" rx="3.2" fill={FUR} className="cat-part cat-gallop-a" />
      <rect x="55" y="41" width="6.5" height="17" rx="3.2" fill={FUR} className="cat-part cat-gallop-b" />

      {/* ears (swept back while running) */}
      <g>
        <path d={pouncing ? "M56 16 L 50 9 L 61 10 Z" : "M56 15 L 52 4 L 62 8 Z"} fill={FUR} />
        <path d={pouncing ? "M72 15 L 76 8 L 66 8 Z" : "M71 14 L 77 4 L 66 7 Z"} fill={FUR} />
        <path d="M57 13 L 55.5 8 L 60.5 9.5 Z" fill={EAR_PINK} />
        <path d="M70 12.5 L 73.5 7.5 L 67.5 8.5 Z" fill={EAR_PINK} />
      </g>

      {/* head */}
      <circle cx="63" cy="22" r="13" fill={FUR} />
      {/* forehead stripes */}
      <g stroke={FUR_DARK} strokeWidth="2.4" strokeLinecap="round" opacity="0.85">
        <path d="M60 11.5 v 4" />
        <path d="M65 11 v 4.5" />
      </g>
      {/* muzzle */}
      <ellipse cx="68" cy="27" rx="7.5" ry="5.5" fill={CREAM} />
      {/* eyes */}
      <g className="cat-part">
        <circle cx="58.5" cy="20" r={pouncing ? 3.2 : 2.6} fill={EYE} />
        <circle cx="69" cy="19.5" r={pouncing ? 3.2 : 2.6} fill={EYE} />
        <circle cx="59.4" cy="19" r="1" fill="#fff" />
        <circle cx="69.9" cy="18.5" r="1" fill="#fff" />
      </g>
      {/* nose + mouth */}
      <path d="M69.4 24.3 l 2.6 -1.5 l 0.4 3 Z" fill={NOSE} />
      <path d="M70.5 26 q -1.5 2 -3.5 1" stroke={FUR_DARK} strokeWidth="1.2" strokeLinecap="round" />
      {/* whiskers */}
      <g stroke={FUR_DARK} strokeWidth="1" strokeLinecap="round" opacity="0.7">
        <path d="M74 25 L 81 23.5" />
        <path d="M74 27 L 81 28" />
      </g>
    </svg>
  );
}

function SittingCat() {
  return (
    <svg width="84" height="64" viewBox="0 0 84 64" fill="none">
      {/* tail curled around the front, swishing */}
      <path
        d="M26 55 C 12 56, 8 46, 17 42"
        stroke={FUR}
        strokeWidth="5.5"
        strokeLinecap="round"
        className="cat-part cat-tail-swish"
      />
      <path d="M19 44.5 C 16.5 44, 16 43, 17 42" stroke={FUR_DARK} strokeWidth="5.5" strokeLinecap="round" className="cat-part cat-tail-swish" />

      {/* haunch */}
      <ellipse cx="31" cy="44" rx="13" ry="13.5" fill={FUR} />
      <path d="M24 38 q 6 -2 11 1" stroke={FUR_DARK} strokeWidth="2.6" strokeLinecap="round" opacity="0.8" fill="none" />
      {/* upright body / chest */}
      <ellipse cx="45" cy="41" rx="13" ry="17" fill={FUR} />
      <ellipse cx="47" cy="46" rx="7.5" ry="11" fill={CREAM} />
      {/* back stripes */}
      <g stroke={FUR_DARK} strokeWidth="2.6" strokeLinecap="round" opacity="0.8">
        <path d="M36 31 q 2 4 0.5 8" />
        <path d="M34 40 q 1.5 4 0.5 7" />
      </g>

      {/* front legs */}
      <rect x="40.5" y="43" width="5.5" height="15" rx="2.7" fill={FUR} />
      <rect x="48.5" y="43" width="5.5" height="15" rx="2.7" fill={FUR} />

      {/* ears upright, one twitching */}
      <g>
        <g className="cat-part cat-ear-twitch">
          <path d="M37 12 L 35 1 L 45 6 Z" fill={FUR} />
          <path d="M38.4 10.5 L 37.4 4.5 L 43 7.4 Z" fill={EAR_PINK} />
        </g>
        <path d="M55 12 L 59 1 L 48 5.5 Z" fill={FUR} />
        <path d="M53.6 10.5 L 55.8 4.5 L 49.8 7 Z" fill={EAR_PINK} />
      </g>

      {/* head */}
      <circle cx="46" cy="18" r="13.5" fill={FUR} />
      <g stroke={FUR_DARK} strokeWidth="2.4" strokeLinecap="round" opacity="0.85">
        <path d="M43 7.5 v 4" />
        <path d="M48.5 7 v 4.5" />
      </g>
      {/* cheeks / muzzle */}
      <ellipse cx="46" cy="24" rx="7.5" ry="5" fill={CREAM} />
      {/* blinking eyes */}
      <g className="cat-part cat-blink">
        <circle cx="40" cy="17" r="2.7" fill={EYE} />
        <circle cx="52" cy="17" r="2.7" fill={EYE} />
        <circle cx="40.9" cy="16" r="1" fill="#fff" />
        <circle cx="52.9" cy="16" r="1" fill="#fff" />
      </g>
      {/* nose + mouth */}
      <path d="M44.6 21.6 h 2.8 l -1.4 2 Z" fill={NOSE} />
      <path d="M46 23.6 q -1.6 2.2 -3.6 1" stroke={FUR_DARK} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M46 23.6 q 1.6 2.2 3.6 1" stroke={FUR_DARK} strokeWidth="1.2" strokeLinecap="round" />
      {/* whiskers */}
      <g stroke={FUR_DARK} strokeWidth="1" strokeLinecap="round" opacity="0.7">
        <path d="M53 22 L 60 20.5" />
        <path d="M53 24.5 L 60 25.5" />
        <path d="M39 22 L 32 20.5" />
        <path d="M39 24.5 L 32 25.5" />
      </g>
    </svg>
  );
}

function SleepingCat() {
  return (
    <svg width="84" height="64" viewBox="0 0 84 64" fill="none">
      <g className="cat-part cat-breathe">
        {/* curled body */}
        <ellipse cx="40" cy="46" rx="21" ry="12.5" fill={FUR} />
        {/* stripes */}
        <g stroke={FUR_DARK} strokeWidth="2.8" strokeLinecap="round" opacity="0.8">
          <path d="M28 38 q 2 5 0 9" />
          <path d="M37 36.5 q 2 5.5 0 10" />
          <path d="M46 37 q 2 5 0 9" />
        </g>
        {/* tail wrapped around front */}
        <path
          d="M22 52 C 30 58, 48 58, 56 53"
          stroke={FUR}
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path d="M52 54.8 C 54 54.5, 55.5 53.8, 56 53" stroke={FUR_DARK} strokeWidth="5.5" strokeLinecap="round" />

        {/* ears resting */}
        <path d="M48 34 L 47 26 L 55 29.5 Z" fill={FUR} />
        <path d="M62 34 L 66 27 L 56 29 Z" fill={FUR} />
        <path d="M49.5 32.5 L 49 28.5 L 53.5 30.5 Z" fill={EAR_PINK} />
        <path d="M60.5 32.5 L 63 28.5 L 58 30 Z" fill={EAR_PINK} />

        {/* head resting on paws */}
        <circle cx="55" cy="42" r="11.5" fill={FUR} />
        <ellipse cx="58" cy="46" rx="6.5" ry="4.5" fill={CREAM} />
        {/* closed eyes */}
        <g stroke={EYE} strokeWidth="1.6" strokeLinecap="round" fill="none">
          <path d="M48.5 41 q 2 2 4 0" />
          <path d="M57.5 40.5 q 2 2 4 0" />
        </g>
        <path d="M58.6 43.8 l 2.4 -1.3 l 0.3 2.6 Z" fill={NOSE} />
        {/* front paw tucked under chin */}
        <ellipse cx="60" cy="52" rx="5" ry="3" fill={CREAM} />
      </g>
    </svg>
  );
}
