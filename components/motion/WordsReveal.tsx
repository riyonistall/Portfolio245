"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { stagger, wordReveal } from "./variants";
import { cn } from "@/lib/utils";

interface WordsRevealProps {
  text: string;
  className?: string;
  wordClassName?: string;
}

export function WordsReveal({ text, className, wordClassName }: WordsRevealProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const words = text.split(" ");
  return (
    <motion.span
      ref={ref}
      className={cn("inline-flex flex-wrap", className)}
      variants={stagger}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
    >
      {words.map((w, i) => (
        <span
          key={i}
          className="relative mr-[0.25em] inline-block overflow-hidden align-bottom leading-[1]"
        >
          <motion.span
            variants={wordReveal}
            className={cn("inline-block will-change-transform", wordClassName)}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
