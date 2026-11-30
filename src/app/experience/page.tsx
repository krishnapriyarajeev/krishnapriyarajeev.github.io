import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/nav/PageHeader";
import { experience } from "@/data/experience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Production AI engineering: LLM agents and NL-to-SQL, LLM document extraction, streaming data pipelines, edge computer vision on NVIDIA Jetson and MLOps.",
};

export default function ExperiencePage() {
  return (
    <main className="mx-auto max-w-4xl px-4 pb-24 pt-28 sm:px-6 sm:pt-32">
      <PageHeader
        digit={2}
        label="Experience"
        title="Experience"
        intro="Roles and the systems they produced, most recent first."
      />

      <ol className="mt-12 space-y-12">
        {experience.map((role, i) => (
          <li key={`${role.title}-${i}`} className="relative border-l border-cream/15 pl-6 sm:pl-8">
            <span
              className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-ink bg-brass"
              aria-hidden="true"
            />

            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="font-display text-lg font-semibold text-cream">{role.title}</h2>
              {role.period && (
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brass">
                  {role.period}
                </span>
              )}
            </div>

            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-cream-faint">
              {role.project} · {role.client}
            </p>

            <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-cream-dim">
              {role.summary}
            </p>

            <ul className="mt-4 space-y-2.5">
              {role.points.map((point, j) => (
                <li key={j} className="flex gap-3 text-sm leading-relaxed text-cream-dim">
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-brass/70" />
                  {point}
                </li>
              ))}
            </ul>

            <ul className="mt-5 flex flex-wrap gap-1.5">
              {role.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded border border-cream/10 bg-ink-2/60 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-cream-faint"
                >
                  {tag}
                </li>
              ))}
            </ul>

            {role.caseStudy && (
              <Link
                href={`/projects/${role.caseStudy}/`}
                className="mt-4 inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-brass hover:underline"
              >
                Case study and architecture →
              </Link>
            )}
          </li>
        ))}
      </ol>
    </main>
  );
}
