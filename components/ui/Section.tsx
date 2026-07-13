"use client";

import { ReactNode, RefObject, useRef } from "react";
import { useSectionProgress } from "@/hooks/useScrollProgress";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  trackRef?: RefObject<HTMLDivElement>;
  ariaLabel?: string;
}

export function Section({
  id,
  children,
  className,
  trackRef,
  ariaLabel,
}: SectionProps) {
  const ref = useRef<HTMLElement>(null);
  useSectionProgress(ref, id);

  return (
    <section
      id={id}
      ref={ref}
      aria-label={ariaLabel}
      className={cn(
        "relative w-full px-6 py-32 sm:px-10 lg:px-16",
        className,
      )}
    >
      {trackRef ? (
        <div
          ref={trackRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
        />
      ) : null}
      {children}
    </section>
  );
}
