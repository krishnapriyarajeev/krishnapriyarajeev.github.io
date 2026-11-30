import Link from "next/link";
import { ROUTED_ENTRIES } from "@/data/dial";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col justify-center px-4 py-28 sm:px-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-alert">
        ☎ Number not in service
      </p>
      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-cream">
        We couldn&apos;t connect that call
      </h1>
      <p className="mt-4 text-[15px] leading-relaxed text-cream-dim">
        The page you asked for doesn&apos;t exist. Here&apos;s the full directory.
      </p>

      <nav aria-label="Directory" className="mt-8 grid gap-1.5 xs:grid-cols-2">
        {ROUTED_ENTRIES.map((e) => (
          <Link
            key={e.digit}
            href={e.href!}
            className="group flex items-center gap-3 rounded border border-cream/10 bg-ink-2/50 px-3 py-2.5 transition-colors hover:border-brass/40"
          >
            <span className="font-mono text-sm text-brass">{e.digit}</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-cream-dim group-hover:text-cream">
              {e.label}
            </span>
          </Link>
        ))}
      </nav>

      <Link href="/" className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-brass hover:underline">
        ← Return to the telephone
      </Link>
    </main>
  );
}
