import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/nav/PageHeader";
import { profile } from "@/data/profile";
import { certifications, education } from "@/data/credentials";
import { skills } from "@/data/skills";

export const metadata: Metadata = {
  title: "About",
  description: `${profile.name} — ${profile.role}. ${profile.summary}`,
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 pb-24 pt-28 sm:px-6 sm:pt-32">
      <PageHeader digit={1} label="About" title="About" />

      <section className="mt-10 max-w-prose space-y-4">
        <p className="text-[15px] leading-relaxed text-cream-dim">
          I&apos;m an AI/ML engineer working across the full width of a model&apos;s life —
          from acquiring and auditing the data, through training and evaluation, to
          quantizing a model and getting it running in production on hardware that has a
          real latency budget.
        </p>
        <p className="text-[15px] leading-relaxed text-cream-dim">
          Most of my work sits in two places. The first is computer vision at the edge:
          detection and tracking pipelines converted to TensorRT and deployed on NVIDIA
          Jetson, where inference has to happen on-device because there is no network to
          fall back on. The second is agentic AI in production: LangGraph agents serving
          live traffic, and the observability and data infrastructure needed to know
          whether they actually work.
        </p>
        <p className="text-[15px] leading-relaxed text-cream-dim">
          The thread between them is that I care most about the part after the notebook.
          A model that scores well and a system that holds up under redelivery, occlusion,
          and a fixed power envelope are different achievements, and the second is the one
          that ships.
        </p>
        <p className="text-[15px] leading-relaxed text-cream-dim">
          I also teach what I learn — TensorRT and quantization workshops, sessions on
          embeddings and vector search, and internal talks on generative models.
        </p>
      </section>

      <section className="mt-14" aria-labelledby="focus">
        <h2 id="focus" className="font-display text-lg font-semibold text-cream">
          Technical focus
        </h2>
        <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.title}>
              <dt className="label">{group.title}</dt>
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

      <section className="mt-14" aria-labelledby="education">
        <h2 id="education" className="font-display text-lg font-semibold text-cream">
          Education
        </h2>
        {education.map((e) => (
          <div
            key={e.school}
            className="mt-5 rounded-lg border border-cream/10 bg-ink-2/50 p-5"
          >
            <p className="font-display text-base font-medium text-cream">
              {e.degree}
              {e.field && ` — ${e.field}`}
            </p>
            <p className="mt-1 text-sm text-cream-dim">{e.school}</p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-cream-faint">
              {e.start} – {e.end}
              {e.grade ? ` · ${e.grade}` : ""}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-14" aria-labelledby="certs">
        <h2 id="certs" className="font-display text-lg font-semibold text-cream">
          Certifications
        </h2>
        <ul className="mt-5 space-y-2.5">
          {certifications.map((c) => (
            <li key={c.name} className="flex gap-3 text-sm text-cream-dim">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brass" />
              <span>
                {c.name} <span className="text-cream-faint">— {c.issuer}</span>
              </span>
            </li>
          ))}
        </ul>

        <Link
          href="/background/"
          className="mt-6 inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-brass hover:underline"
        >
          Full background →
        </Link>
      </section>
    </main>
  );
}
