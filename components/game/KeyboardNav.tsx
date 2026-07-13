"use client";

import { useEffect } from "react";
import { useNav } from "@/hooks/useNav";

const TARGET_BLOCK = ["INPUT", "TEXTAREA", "SELECT"];

export function KeyboardNav() {
  const { next, prev, goTo, goIndex } = useNav();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && TARGET_BLOCK.includes(t.tagName)) return;
      if (t && t.isContentEditable) return;

      switch (e.key) {
        case "ArrowDown":
        case "PageDown":
        case "j":
        case "n":
        case "N":
          e.preventDefault();
          next();
          break;
        case "ArrowUp":
        case "PageUp":
        case "k":
        case "p":
        case "P":
          e.preventDefault();
          prev();
          break;
        case " ":
          e.preventDefault();
          if (e.shiftKey) prev();
          else next();
          break;
        case "Home":
          e.preventDefault();
          goTo("hero");
          break;
        case "End":
          e.preventDefault();
          goTo("contact");
          break;
        case "1":
        case "2":
        case "3":
        case "4":
        case "5":
          e.preventDefault();
          goIndex(parseInt(e.key, 10) - 1);
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, goTo, goIndex]);

  return null;
}
