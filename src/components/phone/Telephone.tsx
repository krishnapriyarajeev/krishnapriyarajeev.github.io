"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { DIAL_BY_DIGIT, ROUTED_ENTRIES } from "@/data/dial";
import { RotaryDial } from "./RotaryDial";

export function Telephone() {
  const [status, setStatus] = useState("");
  const [connecting, setConnecting] = useState<number | null>(null);

  const handleConnect = useCallback((digit: number) => {
    if (DIAL_BY_DIGIT.get(digit)?.href) setConnecting(digit);
  }, []);

  const target = connecting !== null ? DIAL_BY_DIGIT.get(connecting) : null;

  return (
    <div className="flex flex-col items-center">
      {/* Handset cradle above the dial — reads as a telephone, costs almost nothing */}
      <div className="mb-[-18px] flex w-[min(92vw,420px)] items-center justify-between px-6" aria-hidden="true">
        <span className="h-7 w-16 rounded-t-[14px] border border-b-0 border-cream/15 bg-gradient-to-b from-ink-3 to-ink-2 shadow-lg" />
        <span className="mx-3 h-3 flex-1 rounded-full bg-gradient-to-b from-ink-3 to-ink shadow-inner" />
        <span className="h-7 w-16 rounded-t-[14px] border border-b-0 border-cream/15 bg-gradient-to-b from-ink-3 to-ink-2 shadow-lg" />
      </div>

      <RotaryDial onStatus={setStatus} onConnect={handleConnect} />

      {/* Live region — every state change is announced */}
      <p className="sr-only" role="status" aria-live="polite">
        {status}
      </p>

      <p className="mt-6 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-cream-faint">
        {connecting !== null && target?.href ? (
          <span className="text-brass">Connecting · {target.label}</span>
        ) : (
          <>Drag a number to the stop — or click it</>
        )}
      </p>

      {/* Always-visible legend: nobody should have to guess what a digit does.
          These are real links, so the whole site works without any dialing. */}
      <nav
        aria-label="Dial directory"
        className="mt-7 grid w-full max-w-[min(92vw,420px)] grid-cols-1 gap-1.5 xs:grid-cols-2"
      >
        {ROUTED_ENTRIES.map((entry) => (
          <Link
            key={entry.digit}
            href={entry.href!}
            className="group flex items-center gap-3 rounded border border-cream/10 bg-ink-2/50 px-3 py-2.5 transition-colors hover:border-brass/40 hover:bg-ink-3"
          >
            <span className="font-mono text-sm text-brass">{entry.digit}</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-cream-dim transition-colors group-hover:text-cream">
              {entry.label}
            </span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
