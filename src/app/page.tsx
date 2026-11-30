import Link from "next/link";
import { Telephone } from "@/components/phone/Telephone";
import { profile } from "@/data/profile";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        {/* Identity first in the DOM — this is what crawlers and no-JS visitors read. */}
        <div>
          <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-signal">
            <span className="relative flex h-2 w-2">
              <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-signal" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            Available for AI / ML roles
          </p>

          <h1 className="mt-5 font-display text-[clamp(2.2rem,7vw,4.2rem)] font-bold leading-[1.02] tracking-tight text-cream">
            {profile.name}
          </h1>

          <p className="mt-4 font-mono text-sm uppercase tracking-[0.22em] text-brass sm:text-base">
            {profile.role}
          </p>

          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cream-faint">
            {profile.tagline}
          </p>

          <p className="mt-7 max-w-prose text-[15px] leading-relaxed text-cream-dim">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/resume/"
              className="rounded border border-brass bg-brass px-5 py-2.5 font-mono text-[12px] uppercase tracking-[0.14em] text-ink transition-opacity hover:opacity-90"
            >
              Resume
            </Link>
            <Link
              href="/projects/"
              className="rounded border border-cream/25 px-5 py-2.5 font-mono text-[12px] uppercase tracking-[0.14em] text-cream transition-colors hover:border-cream/60"
            >
              Case studies
            </Link>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded border border-cream/25 px-5 py-2.5 font-mono text-[12px] uppercase tracking-[0.14em] text-cream transition-colors hover:border-cream/60"
            >
              GitHub
            </a>
          </div>

          <p className="mt-7 border-l-2 border-brass/30 pl-4 text-sm leading-relaxed text-cream-faint">
            The dial is a shortcut, never a gate — every destination is also an
            ordinary link.
          </p>
        </div>

        {/* The signature interaction — after the identity text in both DOM
            and visual order, so the name is never below the fold. */}
        <div className="flex flex-col items-center lg:justify-end">
          <Telephone />
        </div>
      </div>

    </main>
  );
}
