import { cn } from "@/lib/utils";

export function Tag({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-ink/15 bg-ink/[0.03] px-2.5 py-0.5 text-xs font-mono uppercase tracking-wider text-ink-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
