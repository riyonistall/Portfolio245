import { cn } from "@/lib/utils";

type Variant = "default" | "lime" | "violet" | "cyan" | "yellow";

interface StickerProps {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  rotate?: number;
}

const map: Record<Variant, string> = {
  default: "sticker",
  lime: "sticker sticker--lime",
  violet: "sticker sticker--violet",
  cyan: "sticker sticker--cyan",
  yellow: "sticker sticker--yellow",
};

export function Sticker({
  children,
  variant = "default",
  className,
  rotate = 0,
}: StickerProps) {
  return (
    <span
      className={cn(map[variant], className)}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}

export function SpinningBadge({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const chars = (text + " · ").split("");
  const radius = 56;
  return (
    <div
      className={cn(
        "relative grid h-32 w-32 place-items-center text-ink",
        className,
      )}
    >
      <div className="animate-spin-slow h-full w-full">
        <svg viewBox="0 0 140 140" className="h-full w-full">
          <defs>
            <path
              id="circ"
              d="M70,70 m-56,0 a56,56 0 1,1 112,0 a56,56 0 1,1 -112,0"
            />
          </defs>
          <text
            fontFamily="var(--font-mono)"
            fontSize="11"
            letterSpacing="6"
            fill="currentColor"
            textLength={2 * Math.PI * radius}
          >
            <textPath href="#circ" startOffset="0">
              {chars.join("")}{chars.join("")}
            </textPath>
          </text>
        </svg>
      </div>
      <span className="pointer-events-none absolute text-2xl">✺</span>
    </div>
  );
}
