"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
  { href: "/chess", label: "Chess" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-ink/10 bg-canvas/70 backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-6 sm:px-10 lg:px-16">
        <Link
          href="/"
          className="font-display text-xl tracking-tightest text-ink"
        >
          Riyon<span className="text-accent">.</span>
        </Link>
        <nav className="hidden items-center gap-1 sm:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-1.5 text-sm text-ink-muted transition-colors hover:bg-ink/5 hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <a
          href="mailto:riyonchakraborty21@gmail.com"
          className="hidden items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-canvas transition-transform hover:-translate-y-0.5 sm:inline-flex"
        >
          ✺ Start a project
        </a>
        <a
          href="mailto:riyonchakraborty21@gmail.com"
          className="rounded-full bg-accent px-3 py-1.5 text-xs font-medium text-canvas sm:hidden"
        >
          Hire
        </a>
      </div>
    </header>
  );
}
