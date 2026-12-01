import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/nav/PageHeader";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Engineering case studies with architecture diagrams: LLM agents, NL-to-SQL, streaming data pipelines, edge computer vision on NVIDIA Jetson and MLOps.",
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 pb-24 pt-28 sm:px-6 sm:pt-32">
      <PageHeader
        digit={3}
        label="Projects"
        title="Case studies"
        intro="Eleven systems, each written up as an engineering problem with its architecture diagram: the constraint, the decision, and what it produced."
      />

      <ul className="mt-12 space-y-4">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/projects/${p.slug}/`}
              className="group block rounded-lg border border-cream/10 bg-ink-2/50 p-6 transition-colors hover:border-brass/40 hover:bg-ink-3"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="label">{p.kind}</p>
                <p className="font-mono text-[11px] text-cream-faint">{p.period}</p>
              </div>

              <h2 className="mt-3 font-display text-xl font-semibold leading-snug text-cream transition-colors group-hover:text-brass">
                {p.title}
              </h2>

              <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-cream-dim">
                {p.oneLiner}
              </p>

              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                {p.metrics.slice(0, 3).map((m) => (
                  <li key={m.label}>
                    <span className="font-display text-lg font-semibold text-brass">{m.value}</span>{" "}
                    <span className="font-mono text-[11px] text-cream-faint">{m.label}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-brass">
                Read case study →
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
