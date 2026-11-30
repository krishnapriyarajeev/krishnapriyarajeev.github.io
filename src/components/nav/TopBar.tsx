import Link from "next/link";
import { profile } from "@/data/profile";

/**
 * Fixed at every breakpoint on every route. This is the recruiter's path —
 * resume and GitHub must never require touching the telephone.
 */
export function TopBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-cream/10 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="group flex items-baseline gap-2 sm:gap-3">
          <span className="font-display text-sm font-semibold tracking-tight text-cream sm:text-base">
            {profile.name}
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-cream-faint sm:inline">
            {profile.role}
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-cream-dim transition-colors hover:text-cream sm:inline-block"
          >
            GitHub
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-cream-dim transition-colors hover:text-cream sm:inline-block"
          >
            LinkedIn
          </a>
          <Link
            href="/contact/"
            className="rounded px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-cream-dim transition-colors hover:text-cream"
          >
            Contact
          </Link>
          <Link
            href="/resume/"
            className="rounded border border-brass/50 bg-brass/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-brass transition-colors hover:bg-brass hover:text-ink"
          >
            Resume
          </Link>
        </nav>
      </div>
    </header>
  );
}
