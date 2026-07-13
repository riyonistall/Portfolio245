import type { Metadata } from "next";
import { ChessGame } from "@/components/sections/ChessGame";
import { Sticker } from "@/components/ui/Sticker";
import { Lightning, Spiral, StarSketch } from "@/components/ui/Doodles";

export const metadata: Metadata = {
  title: "Chess",
  description: "Play a quick game of chess.",
};

export default function ChessPage() {
  return (
    <div className="pt-32">
      <section className="relative mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">
        <div
          aria-hidden
          className="pointer-events-none absolute right-6 top-0 hidden lg:block"
        >
          <StarSketch size={90} color="var(--accent)" stroke={3.5} />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute -left-2 top-32 hidden lg:block"
        >
          <Spiral size={80} color="var(--accent-4)" stroke={3} />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute right-32 top-40 hidden lg:block"
        >
          <Lightning size={60} color="var(--accent-2)" stroke={3.5} />
        </div>

        <Sticker variant="violet" rotate={-3} className="mb-4">
          ♞ Play
        </Sticker>
        <h1 className="max-w-3xl font-display text-display tracking-tightest text-ink">
          A quiet game of <span className="squiggle">chess</span>.
        </h1>
        <p className="mt-4 max-w-xl text-ink-muted">
          Drag pieces to move. You play white — black replies automatically.
          Switch to two-player for pass-and-play.
        </p>
        <p className="mt-3 max-w-xl text-sm italic text-ink-muted">
          ✋ Hand-cursor has been benched on this board — it kept hanging the
          queen on move 3. Mouse only, please.
        </p>

        <div className="mt-12">
          <ChessGame />
        </div>
      </section>
    </div>
  );
}
