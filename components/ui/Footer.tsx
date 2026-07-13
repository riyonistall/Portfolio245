import Link from "next/link";
import { profile } from "@/data";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-canvas">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-10 px-6 py-16 sm:px-10 lg:px-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-3">
            <p className="font-display text-3xl tracking-tightest text-ink">
              Got something weird in mind?
            </p>
            <p className="max-w-md text-ink-muted">
              I take a small number of design + engineering engagements at a
              time. Send a note — I&rsquo;ll reply within a day.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="inline-block pt-2 font-display text-2xl tracking-tightest text-accent underline-offset-4 hover:underline"
            >
              {profile.email}
            </a>
          </div>
          <div>
            <p className="mb-4 text-xs font-mono uppercase tracking-widest text-ink-muted">
              Sitemap
            </p>
            <ul className="space-y-2 text-ink">
              <li>
                <Link href="/" className="hover:text-accent">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent">
                  About
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-accent">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/resume" className="hover:text-accent">
                  Resume
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-xs font-mono uppercase tracking-widest text-ink-muted">
              Elsewhere
            </p>
            <ul className="space-y-2 text-ink">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-accent"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col items-start justify-between gap-4 border-t border-ink/10 pt-6 text-xs font-mono uppercase tracking-widest text-ink-muted sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Riyon. All rights reserved.</span>
          <span>{profile.location}</span>
        </div>
      </div>
    </footer>
  );
}
