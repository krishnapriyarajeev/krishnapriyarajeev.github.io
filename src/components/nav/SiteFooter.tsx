import Link from "next/link";
import { profile } from "@/data/profile";
import { ROUTED_ENTRIES } from "@/data/dial";

export function SiteFooter() {
  return (
    <footer className="border-t border-cream/10 bg-ink-2/40">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
          <div>
            <p className="font-display text-base font-semibold text-cream">{profile.name}</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-cream-faint">
              {profile.role}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream-dim">
              {profile.tagline}
            </p>
          </div>

          <nav aria-label="Footer" className="flex gap-10">
            <div>
              <p className="label mb-3">Sections</p>
              <ul className="space-y-2">
                {ROUTED_ENTRIES.map((e) => (
                  <li key={e.digit}>
                    <Link
                      href={e.href!}
                      className="text-sm text-cream-dim transition-colors hover:text-cream"
                    >
                      {e.label.charAt(0) + e.label.slice(1).toLowerCase()}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label mb-3">Elsewhere</p>
              <ul className="space-y-2">
                <li>
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-cream-dim transition-colors hover:text-cream"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-cream-dim transition-colors hover:text-cream"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm text-cream-dim transition-colors hover:text-cream"
                  >
                    Email
                  </a>
                </li>
                <li>
                  <Link
                    href="/resume/"
                    className="text-sm text-cream-dim transition-colors hover:text-cream"
                  >
                    Resume
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <p className="mt-10 border-t border-cream/10 pt-6 font-mono text-[11px] text-cream-faint">
          © {new Date().getFullYear()} {profile.name} · Built with Next.js
        </p>
      </div>
    </footer>
  );
}
