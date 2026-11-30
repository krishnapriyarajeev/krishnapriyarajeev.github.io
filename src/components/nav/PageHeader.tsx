import Link from "next/link";

/**
 * The telephone metaphor recedes to this thin strip once you're reading.
 * Always answers: where am I, and how do I get out?
 */
export function PageHeader({
  digit,
  label,
  title,
  intro,
}: {
  digit: number;
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="border-b border-cream/10 pb-8">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em]">
        <span className="text-signal">● Connected</span>
        <span className="text-cream-faint">/</span>
        <span className="text-brass">{digit}</span>
        <span className="text-cream-dim">{label}</span>
        <Link href="/" className="ml-auto text-cream-faint transition-colors hover:text-cream">
          ← Hang up
        </Link>
      </div>
      <h1 className="mt-6 font-display text-[clamp(1.9rem,5vw,2.9rem)] font-bold leading-tight tracking-tight text-cream">
        {title}
      </h1>
      {intro && <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-cream-dim">{intro}</p>}
    </header>
  );
}
