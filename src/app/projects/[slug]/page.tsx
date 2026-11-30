import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitectureDiagram } from "@/components/diagrams/ArchitectureDiagram";
import { profile } from "@/data/profile";
import { projectBySlug, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return { title: "Not found" };
  return {
    title: project.title,
    description: project.oneLiner,
    openGraph: { title: project.title, description: project.oneLiner, type: "article" },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.oneLiner,
    author: { "@type": "Person", name: profile.name },
    keywords: project.stack.flatMap((g) => g.items).join(", "),
  };

  return (
    <main className="mx-auto max-w-4xl px-4 pb-24 pt-28 sm:px-6 sm:pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Safety net: always say where you are and how to leave. */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-cream/10 pb-6 font-mono text-[11px] uppercase tracking-[0.14em]"
      >
        <span className="text-signal">● Connected</span>
        <span className="text-cream-faint">/</span>
        <Link href="/projects/" className="text-cream-dim transition-colors hover:text-cream">
          Projects
        </Link>
        <span className="text-cream-faint">/</span>
        <span className="text-brass">{project.title}</span>
        <Link href="/" className="ml-auto text-cream-faint transition-colors hover:text-cream">
          ← Hang up
        </Link>
      </nav>

      <header className="mt-8">
        <p className="label">{project.kind}</p>
        <h1 className="mt-3 font-display text-[clamp(1.9rem,5vw,2.9rem)] font-bold leading-tight tracking-tight text-cream">
          {project.title}
        </h1>
        <p className="mt-4 max-w-prose text-base leading-relaxed text-cream-dim">
          {project.oneLiner}
        </p>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-cream-faint">
          {project.context} · {project.period}
        </p>
      </header>

      {/* Metrics up top — what a skimming reader actually retains. */}
      <ul className="mt-10 grid grid-cols-2 gap-4 border-y border-cream/10 py-6 sm:grid-cols-4">
        {project.metrics.map((m) => (
          <li key={m.label}>
            <p className="font-display text-2xl font-bold leading-none text-brass">{m.value}</p>
            <p className="mt-1.5 font-mono text-[10px] uppercase leading-tight tracking-wider text-cream-faint">
              {m.label}
            </p>
          </li>
        ))}
      </ul>

      <section className="mt-12" aria-labelledby="problem">
        <h2 id="problem" className="font-display text-lg font-semibold text-cream">
          The problem
        </h2>
        <div className="mt-4 max-w-prose space-y-4">
          {project.problem.map((p, i) => (
            <p key={i} className="text-[15px] leading-relaxed text-cream-dim">
              {p}
            </p>
          ))}
        </div>
      </section>

      <section className="mt-12" aria-labelledby="constraints">
        <h2 id="constraints" className="font-display text-lg font-semibold text-cream">
          Constraints
        </h2>
        <ul className="mt-4 max-w-prose space-y-2.5">
          {project.constraints.map((c, i) => (
            <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-cream-dim">
              <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-brass" />
              {c}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12" aria-labelledby="architecture">
        <h2 id="architecture" className="font-display text-lg font-semibold text-cream">
          Architecture
        </h2>
        <ArchitectureDiagram id={project.slug} />
      </section>

      <section className="mt-12" aria-labelledby="approach">
        <h2 id="approach" className="font-display text-lg font-semibold text-cream">
          Approach
        </h2>
        <div className="mt-6 space-y-8">
          {project.approach.map((section) => (
            <div key={section.heading}>
              <h3 className="font-display text-base font-medium text-cream">{section.heading}</h3>
              <div className="mt-3 max-w-prose space-y-3">
                {section.body.map((b, i) => (
                  <p key={i} className="text-[15px] leading-relaxed text-cream-dim">
                    {b}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12" aria-labelledby="results">
        <h2 id="results" className="font-display text-lg font-semibold text-cream">
          Results
        </h2>
        <ul className="mt-4 max-w-prose space-y-2.5">
          {project.results.map((r, i) => (
            <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-cream-dim">
              <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-signal" />
              {r}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12" aria-labelledby="role">
        <h2 id="role" className="font-display text-lg font-semibold text-cream">
          My role
        </h2>
        <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-cream-dim">{project.role}</p>
      </section>

      <section className="mt-12" aria-labelledby="stack">
        <h2 id="stack" className="font-display text-lg font-semibold text-cream">
          Stack
        </h2>
        <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {project.stack.map((group) => (
            <div key={group.group}>
              <dt className="label">{group.group}</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-cream/10 bg-ink-2/60 px-2 py-1 font-mono text-[11px] text-cream-dim"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <footer className="mt-14 flex flex-wrap items-center gap-4 border-t border-cream/10 pt-6">
        {project.repo ? (
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded border border-brass/50 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-brass hover:bg-brass hover:text-ink"
          >
            View repository
          </a>
        ) : (
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-cream-faint">
            {project.repoNote}
          </p>
        )}
        <Link
          href="/projects/"
          className="ml-auto font-mono text-[11px] uppercase tracking-[0.14em] text-cream-dim transition-colors hover:text-cream"
        >
          ← All case studies
        </Link>
      </footer>
    </main>
  );
}
