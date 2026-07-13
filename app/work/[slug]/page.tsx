import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProject, getProjects } from "@/data";
import { Tag } from "@/components/ui/Tag";

export const revalidate = 3600;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const project = await getProject(params.slug);
  if (!project) return { title: "Not found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = await getProject(params.slug);
  const all = await getProjects();
  if (!project) notFound();

  const idx = all.findIndex((p) => p.slug === project.slug);
  const next = all[(idx + 1) % all.length];

  return (
    <article className="pt-32">
      <header className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-16">
        <Link
          href="/work"
          className="text-xs font-mono uppercase tracking-widest text-ink-muted hover:text-ink"
        >
          ← Index
        </Link>
        <h1 className="mt-6 font-display text-hero font-medium leading-[0.85] tracking-tightest text-ink">
          {project.title}
        </h1>
        <p className="mt-6 max-w-2xl text-balance text-lg text-ink-muted sm:text-xl">
          {project.description}
        </p>
        <dl className="mt-10 grid grid-cols-2 gap-x-10 gap-y-6 border-t border-ink/10 pt-8 sm:grid-cols-4">
          <div>
            <dt className="text-xs font-mono uppercase tracking-widest text-ink-muted">
              Role
            </dt>
            <dd className="mt-1 text-ink">{project.role}</dd>
          </div>
          <div>
            <dt className="text-xs font-mono uppercase tracking-widest text-ink-muted">
              Year
            </dt>
            <dd className="mt-1 text-ink">{project.year}</dd>
          </div>
          <div>
            <dt className="text-xs font-mono uppercase tracking-widest text-ink-muted">
              Location
            </dt>
            <dd className="mt-1 text-ink">{project.location ?? "—"}</dd>
          </div>
          <div>
            <dt className="text-xs font-mono uppercase tracking-widest text-ink-muted">
              Stack
            </dt>
            <dd className="mt-1 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </dd>
          </div>
        </dl>
      </header>

      <section className="mx-auto mt-16 max-w-[1600px] px-6 sm:px-10 lg:px-16">
        <div
          className="aspect-[16/9] w-full rounded-3xl border border-ink/10"
          style={{
            background: `linear-gradient(135deg, ${project.accent ?? "#ff5fa8"} 0%, var(--canvas) 90%)`,
          }}
        />
      </section>

      <nav className="mx-auto mt-24 max-w-[1600px] border-t border-ink/10 px-6 py-12 sm:px-10 lg:px-16">
        <Link
          href={`/work/${next.slug}`}
          className="group flex items-center justify-between gap-8"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-ink-muted">
            Next project
          </span>
          <span className="font-display text-3xl tracking-tightest text-ink transition-colors group-hover:text-accent sm:text-5xl">
            {next.title} →
          </span>
        </Link>
      </nav>
    </article>
  );
}
