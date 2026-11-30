import type { Metadata } from "next";
import { PageHeader } from "@/components/nav/PageHeader";
import { CERT_CATEGORIES, certifications, education, writingAndTalks } from "@/data/credentials";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Background",
  description: `Education, certifications, technical writing and talks — ${profile.name}, ${profile.role}.`,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alumniOf: education.map((e) => ({
    "@type": e.secondary ? "EducationalOrganization" : "CollegeOrUniversity",
    name: e.school,
  })),
  hasCredential: certifications.map((c) => ({
    "@type": "EducationalOccupationalCredential",
    name: c.name,
    recognizedBy: { "@type": "Organization", name: c.issuer },
  })),
};

export default function CredentialsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 pb-24 pt-28 sm:px-6 sm:pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHeader
        digit={4}
        label="Background"
        title="Background"
        intro="Formal qualifications, and the technical writing and teaching that came out of the work."
      />

      <section className="mt-12" aria-labelledby="education">
        <h2 id="education" className="font-display text-lg font-semibold text-cream">
          Education
        </h2>

        <ol className="mt-6 space-y-3">
          {education.map((e) => (
            <li
              key={`${e.school}-${e.degree}`}
              className={
                e.secondary
                  ? "rounded-lg border border-cream/10 bg-ink-2/30 px-5 py-4"
                  : "rounded-lg border border-brass/25 bg-ink-2/60 p-5"
              }
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3
                  className={
                    e.secondary
                      ? "font-display text-sm font-medium text-cream-dim"
                      : "font-display text-base font-semibold text-cream"
                  }
                >
                  {e.degree}
                  {e.field && <span className="text-cream-dim"> — {e.field}</span>}
                </h3>
                <p
                  className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                    e.secondary ? "text-cream-faint" : "text-brass"
                  }`}
                >
                  {e.start} – {e.end}
                </p>
              </div>

              <p
                className={
                  e.secondary ? "mt-0.5 text-sm text-cream-faint" : "mt-1.5 text-sm text-cream-dim"
                }
              >
                {e.school}
              </p>

              {e.grade && (
                <p
                  className={`inline-block rounded border border-brass/25 bg-brass/10 px-2.5 py-1 font-mono text-brass ${
                    e.secondary ? "mt-2.5 text-[10px]" : "mt-3 text-[11px]"
                  }`}
                >
                  {e.grade}
                </p>
              )}

              {e.notes && e.notes.length > 0 && !e.secondary && (
                <ul className="mt-4 space-y-2">
                  {e.notes.map((n, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed text-cream-dim">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-brass/70" />
                      {n}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14" aria-labelledby="certs">
        <h2 id="certs" className="font-display text-lg font-semibold text-cream">
          Certifications
        </h2>

        <div className="mt-6 space-y-8">
          {CERT_CATEGORIES.map((category) => {
            const items = certifications.filter((c) => c.category === category);
            if (items.length === 0) return null;

            return (
              <div key={category}>
                <p className="label">{category}</p>
                <ul className="mt-3 space-y-2.5">
                  {items.map((c) => (
                    <li
                      key={c.name}
                      className="rounded border border-cream/10 bg-ink-2/40 px-4 py-3"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="font-display text-sm font-medium text-cream">
                          {c.url ? (
                            <a
                              href={c.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="transition-colors hover:text-brass"
                            >
                              {c.name} ↗
                            </a>
                          ) : (
                            c.name
                          )}
                        </h3>
                        {c.issued && (
                          <span className="font-mono text-[10px] uppercase tracking-wider text-cream-faint">
                            {c.issued}
                            {c.expires ? ` – ${c.expires}` : ""}
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-sm text-cream-dim">{c.issuer}</p>

                      {c.credentialId && (
                        <p className="mt-1.5 font-mono text-[10px] text-cream-faint">
                          Credential ID {c.credentialId}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-14" aria-labelledby="writing">
        <h2 id="writing" className="font-display text-lg font-semibold text-cream">
          Writing, talks & mentoring
        </h2>
        <ul className="mt-6 space-y-4">
          {writingAndTalks.map((t) => (
            <li key={t.title} className="border-l-2 border-cream/10 pl-4">
              <h3 className="font-display text-sm font-medium text-cream">{t.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-cream-dim">{t.detail}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
