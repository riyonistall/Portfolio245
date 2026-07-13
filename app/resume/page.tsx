import type { Metadata } from "next";
import { getResume } from "@/data";
import { Tag } from "@/components/ui/Tag";
import { formatYearRange } from "@/lib/utils";
import { Sticker } from "@/components/ui/Sticker";
import {
  HeartSketch,
  StarSketch,
  SunBurst,
} from "@/components/ui/Doodles";

export const metadata: Metadata = {
  title: "Resume",
  description: "Riyon's resume — experience, skills, education.",
};

export default async function ResumePage() {
  const r = await getResume();
  return (
    <div className="pt-32">
      <section className="relative mx-auto max-w-4xl px-6 sm:px-10">
        <div aria-hidden className="pointer-events-none absolute -top-4 right-0 hidden lg:block">
          <SunBurst size={110} color="var(--accent-5)" stroke={3} />
        </div>
        <div aria-hidden className="pointer-events-none absolute top-32 -left-16 hidden lg:block">
          <StarSketch size={60} color="var(--accent)" stroke={3.5} />
        </div>
        <div aria-hidden className="pointer-events-none absolute top-72 right-[-3rem] hidden lg:block">
          <HeartSketch size={50} color="var(--accent-3)" stroke={3} />
        </div>
        <Sticker variant="violet" rotate={-3} className="mb-4">
          ✺ Resume
        </Sticker>
        <h1 className="font-display text-display tracking-tightest text-ink">
          {r.profile.name}
        </h1>
        <p className="mt-4 max-w-2xl text-balance text-lg text-ink-muted">
          {r.profile.bio}
        </p>

        <div className="mt-12 space-y-16">
          <Block title="Experience">
            <ul className="space-y-10">
              {r.experience.map((e) => (
                <li
                  key={e.company + e.start}
                  className="grid gap-2 border-t border-ink/10 pt-6 sm:grid-cols-[180px_1fr] sm:gap-8"
                >
                  <div>
                    <p className="text-sm font-mono text-ink-muted">
                      {formatYearRange(e.start, e.end)}
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl tracking-tightest text-ink">
                      {e.role}
                    </p>
                    <p className="text-ink-muted">
                      {e.url ? (
                        <a
                          href={e.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline-offset-4 hover:text-ink hover:underline"
                        >
                          {e.company}
                        </a>
                      ) : (
                        e.company
                      )}
                      {e.parent ? (
                        <>
                          {", "}
                          {e.parent.url ? (
                            <a
                              href={e.parent.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline-offset-4 hover:text-ink hover:underline"
                            >
                              {e.parent.name}
                            </a>
                          ) : (
                            e.parent.name
                          )}
                        </>
                      ) : null}
                    </p>
                    <ul className="mt-3 space-y-2 text-ink/80">
                      {e.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-3">
                          <span aria-hidden className="mt-2 h-1 w-3 bg-accent" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Skills">
            <div className="space-y-6">
              {r.skills.map((g) => (
                <div
                  key={g.group}
                  className="grid gap-3 border-t border-ink/10 pt-4 sm:grid-cols-[180px_1fr] sm:gap-8"
                >
                  <p className="text-xs font-mono uppercase tracking-widest text-ink-muted">
                    {g.group}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((i) => (
                      <Tag key={i}>{i}</Tag>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Block>

          <Block title="Education">
            <ul className="space-y-6">
              {r.education.map((e) => (
                <li
                  key={e.institution}
                  className="grid gap-2 border-t border-ink/10 pt-6 sm:grid-cols-[180px_1fr] sm:gap-8"
                >
                  <p className="text-sm font-mono text-ink-muted">
                    {formatYearRange(e.start, e.end)}
                  </p>
                  <div>
                    <p className="font-display text-2xl tracking-tightest text-ink">
                      {e.degree}
                    </p>
                    <p className="text-ink-muted">
                      {e.institution} · {e.location}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Awards">
            <ul className="space-y-3">
              {r.awards.map((a) => (
                <li
                  key={a}
                  className="flex items-start gap-3 border-t border-ink/10 pt-4"
                >
                  <span aria-hidden className="mt-2 h-1 w-3 bg-accent" />
                  <span className="text-ink">{a}</span>
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Selected clients">
            <div className="flex flex-wrap gap-2 border-t border-ink/10 pt-4">
              {r.clients.map((c) => (
                <Tag key={c}>{c}</Tag>
              ))}
            </div>
          </Block>
        </div>
      </section>
    </div>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="mb-6 text-xs font-mono uppercase tracking-[0.3em] text-ink-muted">
        {title}
      </h2>
      {children}
    </section>
  );
}
