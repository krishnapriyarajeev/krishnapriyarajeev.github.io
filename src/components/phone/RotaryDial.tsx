"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { DIAL_BY_DIGIT } from "@/data/dial";
import {
  DIAL_ORDER,
  FINGER_STOP_ANGLE,
  angleDelta,
  holePosition,
  pointerAngle,
} from "@/lib/angles";
import { currentRotation, useDialMachine } from "./useDialMachine";

const VIEW = 400;
const CENTER = VIEW / 2;
const FACE_R = 136;
const HOLE_R = 24;
const HOLE_ORBIT = 100;
/** Printed numbers sit outside the rotating face, on the fixed bakelite ring. */
const NUMBER_ORBIT = 159;
const BODY_R = 190;

type Props = {
  onStatus: (text: string) => void;
  onConnect: (digit: number) => void;
};

export function RotaryDial({ onStatus, onConnect }: Props) {
  const router = useRouter();
  const svgRef = useRef<SVGSVGElement>(null);
  const dragRef = useRef<{ digit: number; startAngle: number; rotation: number } | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  const handleSelect = useCallback(
    (digit: number) => {
      const entry = DIAL_BY_DIGIT.get(digit);
      if (!entry) return;
      onConnect(digit);
      if (entry.href) {
        // Give the CONNECTING beat a moment before committing the route.
        window.setTimeout(() => router.push(entry.href!), 620);
      }
    },
    [onConnect, router],
  );

  const { state, dispatch, announcement } = useDialMachine(handleSelect);
  const rotation = currentRotation(state);
  const sweeping = state.phase === "returning";

  useEffect(() => {
    onStatus(announcement);
  }, [announcement, onStatus]);

  /** Convert a pointer event to an angle in the SVG's own coordinate space. */
  const angleFromEvent = useCallback((e: PointerEvent | React.PointerEvent) => {
    const svg = svgRef.current;
    if (!svg) return 0;
    const rect = svg.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return pointerAngle(cx, cy, e.clientX, e.clientY);
  }, []);

  const onPointerDown = useCallback(
    (digit: number) => (e: React.PointerEvent) => {
      if (state.phase !== "idle") return;
      e.preventDefault();
      (e.target as Element).setPointerCapture?.(e.pointerId);
      setHasInteracted(true);
      dragRef.current = { digit, startAngle: angleFromEvent(e), rotation: 0 };
      dispatch({ type: "GRAB", digit });
    },
    [angleFromEvent, dispatch, state.phase],
  );

  useEffect(() => {
    if (state.phase !== "dialing") return;

    const move = (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag) return;
      const angle = angleFromEvent(e);
      // Accumulate so crossing the 0/360 seam doesn't jump a full turn.
      drag.rotation += angleDelta(drag.startAngle, angle);
      drag.startAngle = angle;
      dispatch({ type: "DRAG", rotation: drag.rotation });
    };

    const up = () => {
      dragRef.current = null;
      dispatch({ type: "RELEASE" });
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [angleFromEvent, dispatch, state.phase]);

  const dial = useCallback(
    (digit: number) => {
      if (state.phase !== "idle") return;
      setHasInteracted(true);
      dispatch({ type: "CLICK_DIAL", digit });
    },
    [dispatch, state.phase],
  );

  // Typing a digit anywhere on the page dials it.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      if (!/^[0-9]$/.test(e.key)) return;
      dial(Number(e.key));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dial]);

  const sweepDuration = state.phase === "returning" ? state.durationMs : 0;
  const activeDigit =
    state.phase === "dialing" || state.phase === "selected" || state.phase === "connecting"
      ? state.digit
      : null;

  return (
    <div className="relative w-full min-w-[300px] max-w-[min(92vw,420px)]">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${VIEW} ${VIEW}`}
        className={`h-auto w-full touch-none select-none${hasInteracted ? "" : " dial-attract"}`}
        role="group"
        aria-label="Rotary dial. Drag a number to the finger stop, or activate it directly."
      >
        <defs>
          <radialGradient id="bakelite" cx="38%" cy="30%">
            <stop offset="0%" stopColor="#3A322C" />
            <stop offset="55%" stopColor="#241F1B" />
            <stop offset="100%" stopColor="#15110F" />
          </radialGradient>
          <radialGradient id="faceGrad" cx="40%" cy="32%">
            <stop offset="0%" stopColor="#F5EFE3" />
            <stop offset="70%" stopColor="#E4DACA" />
            <stop offset="100%" stopColor="#CFC3AF" />
          </radialGradient>
          <linearGradient id="brassGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E0C68C" />
            <stop offset="50%" stopColor="#C8A96A" />
            <stop offset="100%" stopColor="#8A7446" />
          </linearGradient>
          <radialGradient id="wellGrad" cx="50%" cy="35%">
            <stop offset="0%" stopColor="#0B0908" />
            <stop offset="100%" stopColor="#201B18" />
          </radialGradient>
          <filter id="softShadow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#000" floodOpacity="0.55" />
          </filter>
          <filter id="innerDepth" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#000" floodOpacity="0.4" />
          </filter>
        </defs>

        {/* Bakelite body behind the dial */}
        <circle cx={CENTER} cy={CENTER} r={BODY_R} fill="url(#bakelite)" filter="url(#softShadow)" />
        <circle cx={CENTER} cy={CENTER} r={BODY_R} fill="none" stroke="#0A0807" strokeWidth="2" />
        <circle cx={CENTER} cy={CENTER} r={BODY_R - 6} fill="none" stroke="#3B322B" strokeWidth="1" opacity="0.5" />

        {/* Printed numbers — on the fixed body, outside the rotating face */}
        {DIAL_ORDER.map((digit) => {
          const { x, y } = holePosition(digit, NUMBER_ORBIT);
          const isActive = activeDigit === digit;
          return (
            <text
              key={`num-${digit}`}
              x={CENTER + x}
              y={CENTER + y}
              textAnchor="middle"
              dominantBaseline="central"
              fontFamily="var(--font-mono), monospace"
              fontSize="19"
              fontWeight="500"
              fill={isActive ? "#E0C68C" : "#CFC3AF"}
              opacity={isActive ? 1 : 0.85}
            >
              {digit}
            </text>
          );
        })}

        {/* The rotating dial face */}
        <g
          className={sweeping ? "dial-sweep" : undefined}
          style={{
            transform: `rotate(${rotation}deg)`,
            transformOrigin: `${CENTER}px ${CENTER}px`,
            transitionDuration: sweeping ? `${sweepDuration}ms` : "0ms",
          }}
        >
          <circle cx={CENTER} cy={CENTER} r={FACE_R} fill="url(#faceGrad)" filter="url(#innerDepth)" />
          <circle cx={CENTER} cy={CENTER} r={FACE_R - 4} fill="none" stroke="#B5A992" strokeWidth="1" opacity="0.6" />

          {DIAL_ORDER.map((digit) => {
            const { x, y } = holePosition(digit, HOLE_ORBIT);
            const entry = DIAL_BY_DIGIT.get(digit)!;
            const isActive = activeDigit === digit;
            return (
              <g key={`hole-${digit}`}>
                {/* Recessed well: dark bore, lit upper rim, shadowed lower rim */}
                <circle cx={CENTER + x} cy={CENTER + y} r={HOLE_R} fill="url(#wellGrad)" />
                <circle
                  cx={CENTER + x}
                  cy={CENTER + y - 0.8}
                  r={HOLE_R}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                  opacity="0.22"
                />
                <circle
                  cx={CENTER + x}
                  cy={CENTER + y}
                  r={HOLE_R}
                  fill="none"
                  stroke={isActive ? "#E0C68C" : "#8C8271"}
                  strokeWidth={isActive ? 2.5 : 1.2}
                  opacity={isActive ? 1 : 0.8}
                />
                {/* Hit target — a real button for keyboard and screen readers */}
                <circle
                  cx={CENTER + x}
                  cy={CENTER + y}
                  r={HOLE_R + 6}
                  fill="transparent"
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={
                    entry.href ? `Dial ${digit} — ${entry.label}` : `Dial ${digit} — not in service`
                  }
                  onPointerDown={onPointerDown(digit)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      dial(digit);
                    }
                  }}
                />
              </g>
            );
          })}

          {/* Centre hub */}
          <circle cx={CENTER} cy={CENTER} r="42" fill="url(#bakelite)" />
          <circle cx={CENTER} cy={CENTER} r="42" fill="none" stroke="#0F0D0C" strokeWidth="1.5" />
          <circle cx={CENTER} cy={CENTER} r="27" fill="none" stroke="#C8A96A" strokeWidth="0.75" opacity="0.3" />
        </g>

        {/* Finger stop — fixed, and drawn last so it sits above the rotating face */}
        <g transform={`rotate(${FINGER_STOP_ANGLE} ${CENTER} ${CENTER})`}>
          <path
            d={`M ${CENTER - 10} ${CENTER - FACE_R - 12}
                L ${CENTER + 10} ${CENTER - FACE_R - 12}
                L ${CENTER + 6.5} ${CENTER - FACE_R + 18}
                L ${CENTER - 6.5} ${CENTER - FACE_R + 18} Z`}
            fill="url(#brassGrad)"
            stroke="#6B5733"
            strokeWidth="1"
            filter="url(#innerDepth)"
          />
        </g>
      </svg>

      {/* Digits 6–9 have no destination; say so rather than failing silently. */}
      {state.phase === "selected" && !DIAL_BY_DIGIT.get(state.digit)?.href && (
        <p
          className="mt-4 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-alert"
          role="status"
        >
          {state.digit === 0 ? "Operator — see directory below" : "Number not in service"}
        </p>
      )}
    </div>
  );
}
