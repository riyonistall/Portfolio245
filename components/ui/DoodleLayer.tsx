"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export interface DoodleSpot {
  node: ReactNode;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  rotate?: number;
  delay?: number;
  drift?: number;
}

interface DoodleLayerProps {
  spots: DoodleSpot[];
  className?: string;
}

export function DoodleLayer({ spots, className }: DoodleLayerProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      {spots.map((s, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            top: s.top,
            left: s.left,
            right: s.right,
            bottom: s.bottom,
          }}
          initial={{ opacity: 0, scale: 0.6, rotate: (s.rotate ?? 0) - 20 }}
          whileInView={{
            opacity: 1,
            scale: 1,
            rotate: s.rotate ?? 0,
          }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{
            duration: 0.7,
            delay: s.delay ?? 0,
            type: "spring",
            stiffness: 90,
          }}
        >
          <motion.div
            animate={{
              y: [0, -(s.drift ?? 8), 0, s.drift ?? 6, 0],
            }}
            transition={{
              duration: 6 + (i % 5),
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2,
            }}
          >
            {s.node}
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
