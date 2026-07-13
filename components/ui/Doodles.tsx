import { cn } from "@/lib/utils";

interface DoodleProps {
  className?: string;
  color?: string;
  stroke?: number;
  size?: number | string;
  title?: string;
}

const defaults = {
  stroke: 4,
  size: 80,
};

const wrapperProps = (p: DoodleProps) => ({
  width: p.size ?? defaults.size,
  height: p.size ?? defaults.size,
  viewBox: "0 0 100 100",
  fill: "none",
  stroke: p.color ?? "currentColor",
  strokeWidth: p.stroke ?? defaults.stroke,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: cn("inline-block", p.className),
  "aria-hidden": true,
});

export function Squiggle(p: DoodleProps) {
  return (
    <svg {...wrapperProps(p)}>
      <path d="M5 50 Q 17 20, 28 50 T 50 50 T 72 50 T 95 50" />
    </svg>
  );
}

export function StarSketch(p: DoodleProps) {
  return (
    <svg {...wrapperProps(p)}>
      <path d="M50 12 L58 41 L88 42 L63 58 L72 86 L50 70 L28 86 L37 58 L12 42 L42 41 Z" />
      <circle cx="50" cy="50" r="3" fill={p.color ?? "currentColor"} stroke="none" />
    </svg>
  );
}

export function SunBurst(p: DoodleProps) {
  return (
    <svg {...wrapperProps(p)}>
      <circle cx="50" cy="50" r="14" />
      <path d="M50 8 V22" />
      <path d="M50 92 V78" />
      <path d="M8 50 H22" />
      <path d="M92 50 H78" />
      <path d="M20 20 L30 30" />
      <path d="M80 80 L70 70" />
      <path d="M80 20 L70 30" />
      <path d="M20 80 L30 70" />
    </svg>
  );
}

export function Spiral(p: DoodleProps) {
  return (
    <svg {...wrapperProps(p)}>
      <path d="M50 50 m -2 0 a 2 2 0 1 0 4 0 a 2 2 0 1 0 -4 0 M50 50 m -8 -2 a 8 8 0 1 1 16 0 a 8 8 0 1 1 -16 4 M50 50 m -16 -4 a 16 16 0 1 1 32 0 a 16 16 0 1 1 -32 8 M50 50 m -26 -6 a 26 26 0 1 1 52 0 a 26 26 0 1 1 -52 12" />
    </svg>
  );
}

export function Lightning(p: DoodleProps) {
  return (
    <svg {...wrapperProps(p)}>
      <path d="M58 8 L28 52 L48 52 L40 92 L74 42 L52 42 Z" />
    </svg>
  );
}

export function HeartSketch(p: DoodleProps) {
  return (
    <svg {...wrapperProps(p)}>
      <path d="M50 84 C 12 60, 12 26, 32 26 C 42 26, 50 36, 50 36 C 50 36, 58 26, 68 26 C 88 26, 88 60, 50 84 Z" />
      <path d="M38 38 Q 42 34, 46 38" strokeWidth={2} />
    </svg>
  );
}

export function ArrowScribble(p: DoodleProps) {
  return (
    <svg {...wrapperProps(p)} viewBox="0 0 120 60">
      <path d="M5 30 Q 30 10, 55 30 T 105 30" />
      <path d="M105 30 L92 22" />
      <path d="M105 30 L92 38" />
    </svg>
  );
}

export function ScribbleUnderline(p: DoodleProps) {
  return (
    <svg {...wrapperProps(p)} viewBox="0 0 200 30">
      <path d="M5 18 C 30 4, 60 26, 90 14 S 160 26, 195 12" />
    </svg>
  );
}

export function Smiley(p: DoodleProps) {
  return (
    <svg {...wrapperProps(p)}>
      <circle cx="50" cy="50" r="38" />
      <circle cx="38" cy="42" r="3" fill={p.color ?? "currentColor"} stroke="none" />
      <circle cx="62" cy="42" r="3" fill={p.color ?? "currentColor"} stroke="none" />
      <path d="M34 60 Q 50 76, 66 60" />
    </svg>
  );
}

export function CloudDoodle(p: DoodleProps) {
  return (
    <svg {...wrapperProps(p)} viewBox="0 0 120 80">
      <path d="M30 60 Q 10 60, 14 44 Q 14 30, 32 32 Q 36 16, 56 18 Q 76 14, 80 34 Q 102 32, 102 50 Q 108 64, 88 64 L 30 64 Z" />
    </svg>
  );
}

export function Crown(p: DoodleProps) {
  return (
    <svg {...wrapperProps(p)} viewBox="0 0 120 80">
      <path d="M10 64 L20 22 L40 50 L60 14 L80 50 L100 22 L110 64 Z" />
      <path d="M10 70 L110 70" />
      <circle cx="20" cy="22" r="4" fill={p.color ?? "currentColor"} stroke="none" />
      <circle cx="60" cy="14" r="4" fill={p.color ?? "currentColor"} stroke="none" />
      <circle cx="100" cy="22" r="4" fill={p.color ?? "currentColor"} stroke="none" />
    </svg>
  );
}

export function EyeDoodle(p: DoodleProps) {
  return (
    <svg {...wrapperProps(p)} viewBox="0 0 120 80">
      <path d="M10 40 Q 60 -8, 110 40 Q 60 88, 10 40 Z" />
      <circle cx="60" cy="40" r="14" />
      <circle cx="60" cy="40" r="6" fill={p.color ?? "currentColor"} stroke="none" />
      <path d="M70 30 Q 74 26, 78 30" strokeWidth={2} />
    </svg>
  );
}

export function FlowerDoodle(p: DoodleProps) {
  return (
    <svg {...wrapperProps(p)}>
      <circle cx="50" cy="22" r="12" />
      <circle cx="78" cy="50" r="12" />
      <circle cx="50" cy="78" r="12" />
      <circle cx="22" cy="50" r="12" />
      <circle cx="50" cy="50" r="9" fill={p.color ?? "currentColor"} stroke="none" />
    </svg>
  );
}

export function BlobShape(p: DoodleProps) {
  return (
    <svg {...wrapperProps(p)}>
      <path
        d="M30 18 Q 60 4, 78 22 Q 96 40, 84 62 Q 74 84, 50 86 Q 22 88, 14 64 Q 4 38, 30 18 Z"
        fill={p.color ?? "currentColor"}
        stroke="none"
      />
    </svg>
  );
}

export function PlusBurst(p: DoodleProps) {
  return (
    <svg {...wrapperProps(p)}>
      <path d="M50 18 V82" />
      <path d="M18 50 H82" />
      <path d="M28 28 L72 72" />
      <path d="M72 28 L28 72" />
    </svg>
  );
}

export function ZigZag(p: DoodleProps) {
  return (
    <svg {...wrapperProps(p)} viewBox="0 0 200 40">
      <path d="M5 20 L25 8 L45 32 L65 8 L85 32 L105 8 L125 32 L145 8 L165 32 L185 8 L195 20" />
    </svg>
  );
}

export function DotGrid(p: DoodleProps) {
  const dots = [];
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 5; x++) {
      dots.push(
        <circle
          key={`${x}-${y}`}
          cx={15 + x * 17}
          cy={15 + y * 17}
          r="3"
          fill={p.color ?? "currentColor"}
          stroke="none"
        />,
      );
    }
  }
  return (
    <svg {...wrapperProps(p)}>
      {dots}
    </svg>
  );
}

export function CheckMark(p: DoodleProps) {
  return (
    <svg {...wrapperProps(p)}>
      <path d="M16 52 L40 78 L86 22" />
    </svg>
  );
}
