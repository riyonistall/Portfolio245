import type { Metadata } from "next";
import Link from "next/link";
import { getProjects } from "@/data";
import { Sticker } from "@/components/ui/Sticker";
import {
  Lightning,
  Spiral,
  StarSketch,
} from "@/components/ui/Doodles";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected work — brands, products, and experiments.",
};

export default async function WorkIndexPage() {
  const projects = await getProjects();
  return (
    <div className="pt-32">
      <section className="relative mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-16">
        <div aria-hidden className="pointer-events-none absolute right-6 top-0 hidden lg:block">
          <StarSketch size={90} color="var(--accent)" stroke={3.5} />
        </div>
        <div aria-hidden className="pointer-events-none absolute -left-2 top-32 hidden lg:block">
          <Spiral size={80} color="var(--accent-3)" stroke={3} />
        </div>
        <div aria-hidden className="pointer-events-none absolute right-32 top-40 hidden lg:block">
          <Lightning size={60} color="var(--accent-5)" stroke={3.5} />
        </div>
        <Sticker variant="lime" rotate={-3} className="mb-4">
          ✺ Index
        </Sticker>
        <h1 className="max-w-3xl font-display text-display tracking-tightest text-ink">
          Every project I&rsquo;ve been proud to{" "}
          <span className="squiggle">ship</span>.
        </h1>

        <ul className="mt-16 divide-y divide-ink/10 border-y border-ink/10">
          {projects.map((p, i) => {
            const rowClass =
              "group grid grid-cols-[40px_1fr_auto] items-center gap-6 py-7 sm:grid-cols-[60px_1.4fr_1fr_auto] sm:gap-10";
            const inner = (
              <>
                <span className="font-mono text-xs text-ink-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="font-display text-2xl tracking-tightest text-ink transition-colors group-hover:text-accent sm:text-4xl">
                  {p.title}
                </h2>
                <p className="hidden text-ink-muted sm:block">{p.summary}</p>
                <span className="hidden text-ink-muted transition-transform group-hover:translate-x-1 sm:inline">
                  →
                </span>
              </>
            );
            return (
              <li key={p.slug}>
                {p.url ? (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={rowClass}
                  >
                    {inner}
                  </a>
                ) : (
                  <Link href={`/work/${p.slug}`} className={rowClass}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
