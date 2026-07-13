"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useAppStore } from "@/store";

export function HandPointer() {
  const pathname = usePathname();
  const handDisabled = pathname === "/chess";
  const visible = useAppStore((s) => s.handPointer.visible) && !handDisabled;
  const pinching = useAppStore((s) => s.handPointer.pinching);
  const targetX = useAppStore((s) => s.handPointer.x);
  const targetY = useAppStore((s) => s.handPointer.y);

  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      pos.current.x += (targetX - pos.current.x) * 0.25;
      pos.current.y += (targetY - pos.current.y) * 0.25;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.current.x - 28}px, ${pos.current.y - 28}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.current.x - 5}px, ${pos.current.y - 5}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [targetX, targetY]);

  if (!visible) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[55] h-14 w-14 rounded-full border-[3px] transition-[width,height,background-color,border-color] duration-150"
        style={{
          borderColor: pinching ? "transparent" : "var(--accent-2)",
          background: pinching ? "var(--accent)" : "transparent",
          boxShadow: pinching
            ? "0 0 0 6px rgba(255,60,172,0.3)"
            : "0 0 16px rgba(198,255,0,0.6)",
        }}
      />
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[55] h-[10px] w-[10px] rounded-full"
        style={{ background: pinching ? "var(--canvas)" : "var(--accent)" }}
      />
    </>
  );
}
