import Link from "next/link";
import { profile } from "@/data/profile";
import { certifications, education } from "@/data/credentials";
import { employer, resumeTracks, type ResumeEntry, type ResumeTrack } from "@/data/resumes";

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function Entry({ entry }: { entry: ResumeEntry }) {
  return (
    <li className="break-inside-avoid">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h4 className="font-display text-[15px] font-semibold text-cream print:text-[10.5pt]">
          {entry.title}
          {entry.href && (
            <a
              href={entry.href}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 font-mono text-[11px] font-normal text-brass [overflow-wrap:anywhere] hover:underline print:text-[8.5pt]"
            >
              {bare(entry.href)}
            </a>
          )}
        </h4>
        {entry.caseStudy && (
          <Link
            href={`/projects/${entry.caseStudy}/`}
            className="font-mono text-[11px] uppercase tracking-[0.12em] text-brass hover:underline print:hidden"
          >
            Case study →
          </Link>
        )}
      </div>
      <p className="mt-0.5 font-mono text-[11px] text-cream-faint print:text-[8.5pt]">{entry.stack}</p>
      <ul className="mt-2 space-y-1.5 print:mt-1 print:space-y-0.5">
        {entry.points.map((p, j) => (
          <li
            key={j}
            className="flex gap-2.5 text-sm leading-relaxed text-cream-dim print:text-[9.5pt] print:leading-snug"
          >
            <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-brass/70 print:mt-[5px]" />
            {p}
          </li>
        ))}
      </ul>
    </li>
  );
}

export function ResumeView({ track }: { track: ResumeTrack }) {
  const section = "mt-10 print:mt-4";
  return (
    <main className="resume-sheet mx-auto max-w-3xl px-4 pb-24 pt-28 sm:px-6 sm:pt-32 print:max-w-none print:p-0">
      {/* Plain links, so switching versions works without JavaScript. */}
      <nav aria-label="Resume version" className="mb-8 flex flex-wrap gap-2 print:hidden">
        {resumeTracks.map((t) => {
          const active = t.slug === track.slug;
          return (
            <Link
              key={t.slug}
              href={t.path}
              aria-current={active ? "page" : undefined}
              className={`rounded border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                active
                  ? "border-brass bg-brass/10 text-brass"
                  : "border-cream/15 text-cream-dim hover:border-brass/50 hover:text-cream"
              }`}
            >
              {t.tab}
            </Link>
          );
        })}
      </nav>

      <header className="border-b border-cream/10 pb-8 print:pb-3">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-[clamp(1.9rem,5vw,2.6rem)] font-bold tracking-tight text-cream print:text-[20pt]">
              {profile.name}
            </h1>
            <p className="print-accent mt-2 font-mono text-sm uppercase tracking-[0.2em] text-brass print:mt-1 print:text-[9pt]">
              {track.headline}
            </p>
          </div>
          <a
            href={track.pdf}
            download
            className="rounded border border-brass bg-brass px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-opacity hover:opacity-90 print:hidden"
          >
            Download PDF ↓
          </a>
        </div>

        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[12px] text-cream-dim print:mt-2 print:text-[8.5pt]">
          <li>
            <a href={`mailto:${profile.email}`} className="hover:text-brass">
              {profile.email}
            </a>
          </li>
          <li>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-brass">
              {bare(profile.links.linkedin)}
            </a>
          </li>
          <li>
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-brass">
              {bare(profile.links.github)}
            </a>
          </li>
          <li className="text-cream-faint">{profile.location}</li>
        </ul>
      </header>

      <section className={section} aria-labelledby="summary">
        <h2 id="summary" className="label">
          Summary
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-cream-dim print:mt-1 print:text-[9.5pt] print:leading-snug">
          {track.summary}
        </p>
      </section>

      <section className={section} aria-labelledby="skills">
        <h2 id="skills" className="label">
          Skills
        </h2>
        <dl className="mt-4 space-y-2.5 print:mt-1 print:space-y-0.5">
          {track.skills.map((g) => (
            <div key={g.group} className="flex flex-col gap-1 sm:flex-row sm:gap-4 print:flex-row print:gap-3">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-cream-faint sm:w-52 sm:shrink-0 print:w-44 print:shrink-0 print:text-[8pt]">
                {g.group}
              </dt>
              <dd className="text-sm text-cream-dim print:text-[9pt] print:leading-snug">{g.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={section} aria-labelledby="exp">
        <h2 id="exp" className="label">
          Experience
        </h2>
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 print:mt-1">
          <h3 className="font-display text-base font-semibold text-cream print:text-[11pt]">
            {employer.title}, {employer.company}
          </h3>
          <span className="print-accent font-mono text-[11px] text-brass print:text-[8.5pt]">
            {employer.period} · {employer.location}
          </span>
        </div>
        <ol className="mt-5 space-y-6 print:mt-2 print:space-y-2.5">
          {track.entries.map((e) => (
            <Entry key={e.title} entry={e} />
          ))}
        </ol>
      </section>

      {track.personal.length > 0 && (
        <section className={section} aria-labelledby="personal">
          <h2 id="personal" className="label">
            Personal projects
          </h2>
          <ol className="mt-4 space-y-6 print:mt-1">
            {track.personal.map((e) => (
              <Entry key={e.title} entry={e} />
            ))}
          </ol>
        </section>
      )}

      <section className={section} aria-labelledby="edu">
        <h2 id="edu" className="label">
          Education
        </h2>
        {education
          .filter((e) => !e.secondary)
          .map((e) => (
            <div key={e.school} className="mt-3 print:mt-1">
              <p className="font-display text-base font-medium text-cream print:text-[10pt]">
                {e.degree}
                {e.field && `, ${e.field}`}
              </p>
              <p className="mt-0.5 text-sm text-cream-dim print:text-[9pt]">
                {e.school}
                <span className="font-mono text-[11px] text-cream-faint print:text-[8.5pt]">
                  {" "}
                  · {e.start} – {e.end}
                  {e.grade ? ` · ${e.grade}` : ""}
                </span>
              </p>
            </div>
          ))}
      </section>

      <section className={`${section} print:hidden`} aria-labelledby="certs-r">
        <h2 id="certs-r" className="label">
          Certifications
        </h2>
        <ul className="mt-3 space-y-1.5">
          {certifications.map((c) => (
            <li key={c.name} className="text-sm text-cream-dim">
              {c.name} <span className="text-cream-faint">({c.issuer})</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
