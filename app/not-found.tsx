import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[80svh] flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-ink-muted">
        404
      </p>
      <h1 className="font-display text-display tracking-tightest text-ink">
        Page wandered off.
      </h1>
      <Link
        href="/"
        className="rounded-full bg-ink px-5 py-2.5 text-sm text-canvas hover:bg-ink/85"
      >
        Back home
      </Link>
    </div>
  );
}
