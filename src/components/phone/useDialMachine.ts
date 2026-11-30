"use client";

import { useEffect, useReducer, useRef } from "react";
import { DIAL_BY_DIGIT } from "@/data/dial";
import { clampRotation, isCommitted, returnDuration, rotationFor } from "@/lib/angles";

/**
 * Six states, per the plan. A discriminated union rather than a state-machine
 * library — at this size a library would be more code than the machine.
 */
/** Below this much rotation, a press-and-release counts as a click. */
const CLICK_EPSILON = 3;

export type DialState =
  | { phase: "idle" }
  | { phase: "dialing"; digit: number; rotation: number }
  | { phase: "returning"; digit: number; rotation: number; durationMs: number }
  | { phase: "selected"; digit: number }
  | { phase: "connecting"; digit: number }
  | { phase: "connected"; digit: number };

type Action =
  | { type: "GRAB"; digit: number }
  | { type: "DRAG"; rotation: number }
  | { type: "RELEASE" }
  | { type: "CLICK_DIAL"; digit: number }
  | { type: "SWEEP_DONE" }
  | { type: "CONNECT" }
  | { type: "CONNECTED" }
  | { type: "RESET" };

export function dialReducer(state: DialState, action: Action): DialState {
  switch (action.type) {
    case "GRAB":
      if (state.phase !== "idle") return state;
      return { phase: "dialing", digit: action.digit, rotation: 0 };

    case "DRAG":
      if (state.phase !== "dialing") return state;
      return { ...state, rotation: clampRotation(action.rotation, state.digit) };

    case "RELEASE": {
      if (state.phase !== "dialing") return state;

      // Released without rotating at all: that was a click, not a drag.
      // Replay the full sweep so click and drag feel identical.
      if (state.rotation < CLICK_EPSILON) {
        const full = rotationFor(state.digit);
        return {
          phase: "returning",
          digit: state.digit,
          rotation: full,
          durationMs: returnDuration(full),
        };
      }

      // A partial pull is not a dial — sweep back and register nothing.
      const committed = isCommitted(state.rotation, state.digit);
      return {
        phase: "returning",
        digit: committed ? state.digit : -1,
        rotation: state.rotation,
        durationMs: returnDuration(state.rotation),
      };
    }

    case "CLICK_DIAL": {
      if (state.phase !== "idle") return state;
      // Click and keyboard replay the full sweep, so every input feels identical.
      const rotation = rotationFor(action.digit);
      return {
        phase: "returning",
        digit: action.digit,
        rotation,
        durationMs: returnDuration(rotation),
      };
    }

    case "SWEEP_DONE":
      if (state.phase !== "returning") return state;
      if (state.digit < 0) return { phase: "idle" };
      return { phase: "selected", digit: state.digit };

    case "CONNECT":
      if (state.phase !== "selected") return state;
      return { phase: "connecting", digit: state.digit };

    case "CONNECTED":
      if (state.phase !== "connecting") return state;
      return { phase: "connected", digit: state.digit };

    case "RESET":
      return { phase: "idle" };

    default:
      return state;
  }
}

/** Live rotation of the dial group, in degrees. */
export function currentRotation(state: DialState): number {
  if (state.phase === "dialing" || state.phase === "returning") return state.rotation;
  return 0;
}

export type DialMachine = {
  state: DialState;
  dispatch: React.Dispatch<Action>;
  /** Screen-reader announcement for the current state. */
  announcement: string;
};

export function useDialMachine(onSelect: (digit: number) => void): DialMachine {
  const [state, dispatch] = useReducer(dialReducer, { phase: "idle" });
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  // The sweep is a CSS transition; this timer mirrors its duration.
  useEffect(() => {
    if (state.phase !== "returning") return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => dispatch({ type: "SWEEP_DONE" }), reduced ? 0 : state.durationMs);
    return () => window.clearTimeout(t);
  }, [state.phase, state]);

  // Selection resolves immediately into the connecting beat.
  useEffect(() => {
    if (state.phase !== "selected") return;
    onSelectRef.current(state.digit);
  }, [state]);

  return { state, dispatch, announcement: describe(state) };
}

function describe(state: DialState): string {
  switch (state.phase) {
    case "dialing":
      return `Dialing ${state.digit}`;
    case "selected":
      return `Dialed ${state.digit}. ${DIAL_BY_DIGIT.get(state.digit)?.label ?? ""}`;
    case "connecting":
      return "Connecting";
    case "connected":
      return `Connected. ${DIAL_BY_DIGIT.get(state.digit)?.label ?? ""}`;
    default:
      return "";
  }
}
