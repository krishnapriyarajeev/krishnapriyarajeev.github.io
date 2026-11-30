import { describe, expect, it } from "vitest";
import { currentRotation, dialReducer, type DialState } from "../src/components/phone/useDialMachine";
import { rotationFor } from "../src/lib/angles";

const idle: DialState = { phase: "idle" };

/** Drive the reducer through a list of actions. */
const run = (start: DialState, ...actions: Parameters<typeof dialReducer>[1][]) =>
  actions.reduce(dialReducer, start);

describe("dialReducer — drag path", () => {
  it("runs a full dial from grab to connected", () => {
    let s = run(idle, { type: "GRAB", digit: 3 });
    expect(s.phase).toBe("dialing");

    s = dialReducer(s, { type: "DRAG", rotation: rotationFor(3) });
    expect(currentRotation(s)).toBe(rotationFor(3));

    s = dialReducer(s, { type: "RELEASE" });
    expect(s.phase).toBe("returning");

    s = dialReducer(s, { type: "SWEEP_DONE" });
    expect(s).toEqual({ phase: "selected", digit: 3 });

    s = dialReducer(s, { type: "CONNECT" });
    expect(s.phase).toBe("connecting");

    s = dialReducer(s, { type: "CONNECTED" });
    expect(s).toEqual({ phase: "connected", digit: 3 });
  });

  it("discards a pull too short to commit", () => {
    const s = run(
      idle,
      { type: "GRAB", digit: 5 },
      { type: "DRAG", rotation: rotationFor(5) * 0.2 },
      { type: "RELEASE" },
      { type: "SWEEP_DONE" },
    );
    expect(s.phase).toBe("idle");
  });

  it("clamps drag beyond the finger stop", () => {
    const s = run(idle, { type: "GRAB", digit: 2 }, { type: "DRAG", rotation: 9999 });
    expect(currentRotation(s)).toBe(rotationFor(2));
  });

  it("refuses to rotate backwards past rest", () => {
    const s = run(idle, { type: "GRAB", digit: 2 }, { type: "DRAG", rotation: -50 });
    expect(currentRotation(s)).toBe(0);
  });
});

describe("dialReducer — press and release without dragging", () => {
  // Regression: a plain click fires GRAB then RELEASE with no movement.
  // It must still dial, not be discarded as an incomplete pull.
  it("treats a zero-rotation release as a click, not an aborted drag", () => {
    const s = run(idle, { type: "GRAB", digit: 3 }, { type: "RELEASE" }, { type: "SWEEP_DONE" });
    expect(s).toEqual({ phase: "selected", digit: 3 });
  });

  it("replays the full sweep for that click", () => {
    const s = run(idle, { type: "GRAB", digit: 3 }, { type: "RELEASE" });
    expect(currentRotation(s)).toBe(rotationFor(3));
  });

  it("still discards a real but partial drag", () => {
    const s = run(
      idle,
      { type: "GRAB", digit: 5 },
      { type: "DRAG", rotation: rotationFor(5) * 0.4 },
      { type: "RELEASE" },
      { type: "SWEEP_DONE" },
    );
    expect(s.phase).toBe("idle");
  });
});

describe("dialReducer — click and keyboard path", () => {
  it("produces the same result as a full drag", () => {
    const clicked = run(idle, { type: "CLICK_DIAL", digit: 4 }, { type: "SWEEP_DONE" });
    const dragged = run(
      idle,
      { type: "GRAB", digit: 4 },
      { type: "DRAG", rotation: rotationFor(4) },
      { type: "RELEASE" },
      { type: "SWEEP_DONE" },
    );
    expect(clicked).toEqual(dragged);
    expect(clicked).toEqual({ phase: "selected", digit: 4 });
  });

  it("replays the full sweep so the animation matches a drag", () => {
    const s = dialReducer(idle, { type: "CLICK_DIAL", digit: 0 });
    expect(currentRotation(s)).toBe(rotationFor(0));
  });
});

describe("dialReducer — guards", () => {
  it("ignores a second grab mid-dial", () => {
    const dialing = run(idle, { type: "GRAB", digit: 3 });
    expect(dialReducer(dialing, { type: "GRAB", digit: 7 })).toBe(dialing);
  });

  it("ignores clicks while already dialing", () => {
    const dialing = run(idle, { type: "GRAB", digit: 3 });
    expect(dialReducer(dialing, { type: "CLICK_DIAL", digit: 9 })).toBe(dialing);
  });

  it("ignores out-of-order transitions", () => {
    expect(dialReducer(idle, { type: "CONNECT" })).toBe(idle);
    expect(dialReducer(idle, { type: "SWEEP_DONE" })).toBe(idle);
    expect(dialReducer(idle, { type: "RELEASE" })).toBe(idle);
  });

  it("returns to idle from any state on RESET", () => {
    const connected: DialState = { phase: "connected", digit: 3 };
    expect(dialReducer(connected, { type: "RESET" })).toEqual(idle);
  });
});

describe("currentRotation", () => {
  it("is zero at rest and after selection", () => {
    expect(currentRotation(idle)).toBe(0);
    expect(currentRotation({ phase: "selected", digit: 3 })).toBe(0);
    expect(currentRotation({ phase: "connected", digit: 3 })).toBe(0);
  });
});
