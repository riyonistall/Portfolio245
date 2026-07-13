import { cn } from "@/lib/utils";

const glyphs = ["✺", "✦", "✱", "❍", "✷"];

export function Marquee({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  const doubled = [...items, ...items];
  return (
    <div className={cn("relative w-full overflow-hidden py-6", className)}>
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="mx-8 inline-flex items-center text-2xl font-display tracking-tightest text-ink/60 sm:text-4xl lg:text-5xl"
          >
            {item}
            <span
              className="mx-8 text-3xl"
              style={{
                color:
                  i % 5 === 0
                    ? "var(--accent)"
                    : i % 5 === 1
                      ? "var(--accent-2)"
                      : i % 5 === 2
                        ? "var(--accent-3)"
                        : i % 5 === 3
                          ? "var(--accent-4)"
                          : "var(--accent-5)",
              }}
            >
              {glyphs[i % glyphs.length]}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
