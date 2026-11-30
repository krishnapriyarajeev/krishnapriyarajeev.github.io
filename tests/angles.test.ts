import { describe, expect, it } from "vitest";
import {
  DIAL_ORDER,
  FINGER_STOP_ANGLE,
  angleDelta,
  clampRotation,
  holeAngle,
  isCommitted,
  normalize,
  pointerAngle,
  returnDuration,
  rotationFor,
} from "../src/lib/angles";

describe("holeAngle", () => {
  it("places digit 1 nearest the finger stop and 0 furthest", () => {
    // Measured as clockwise travel to the stop, not as raw angle.
    expect(rotationFor(1)).toBeLessThan(rotationFor(0));
    expect(rotationFor(1)).toBe(30);
    expect(rotationFor(0)).toBe(300);
  });

  it("spaces every hole evenly around the face", () => {
    const angles = DIAL_ORDER.map(holeAngle);
    for (let i = 1; i < angles.length; i++) {
      // Holes run anticlockwise as digits increase, wrapping past 0°.
      expect(angleDelta(angles[i - 1], angles[i])).toBe(-30);
    }
  });

  it("keeps every hole clear of the finger stop", () => {
    DIAL_ORDER.forEach((d) => {
      expect(holeAngle(d)).not.toBe(FINGER_STOP_ANGLE);
    });
  });

  it("rejects non-digits", () => {
    expect(() => holeAngle(12)).toThrow();
  });
});

describe("rotationFor", () => {
  it("makes larger dial positions travel further, as on a real phone", () => {
    expect(rotationFor(1)).toBeLessThan(rotationFor(5));
    expect(rotationFor(5)).toBeLessThan(rotationFor(0));
  });

  it("always rotates a positive amount within one turn", () => {
    DIAL_ORDER.forEach((d) => {
      expect(rotationFor(d)).toBeGreaterThan(0);
      expect(rotationFor(d)).toBeLessThan(360);
    });
  });
});

describe("normalize", () => {
  it("wraps into [0, 360)", () => {
    expect(normalize(0)).toBe(0);
    expect(normalize(360)).toBe(0);
    expect(normalize(-90)).toBe(270);
    expect(normalize(450)).toBe(90);
  });
});

describe("angleDelta", () => {
  it("returns the short way around", () => {
    expect(angleDelta(10, 20)).toBe(10);
    expect(angleDelta(20, 10)).toBe(-10);
  });

  it("crosses the 0/360 seam without jumping a full turn", () => {
    expect(angleDelta(350, 10)).toBe(20);
    expect(angleDelta(10, 350)).toBe(-20);
  });

  it("stays within (-180, 180]", () => {
    for (let from = 0; from < 360; from += 17) {
      for (let to = 0; to < 360; to += 23) {
        const d = angleDelta(from, to);
        expect(d).toBeGreaterThan(-180);
        expect(d).toBeLessThanOrEqual(180);
      }
    }
  });
});

describe("pointerAngle", () => {
  it("reads 0 directly above centre and 180 directly below", () => {
    expect(pointerAngle(0, 0, 0, -10)).toBeCloseTo(0);
    expect(pointerAngle(0, 0, 0, 10)).toBeCloseTo(180);
  });

  it("increases clockwise", () => {
    expect(pointerAngle(0, 0, 10, 0)).toBeCloseTo(90);
    expect(pointerAngle(0, 0, -10, 0)).toBeCloseTo(270);
  });
});

describe("clampRotation", () => {
  it("cannot rotate backwards past rest", () => {
    expect(clampRotation(-40, 3)).toBe(0);
  });

  it("cannot rotate past the finger stop", () => {
    expect(clampRotation(999, 3)).toBe(rotationFor(3));
  });

  it("passes through valid rotation untouched", () => {
    const mid = rotationFor(3) / 2;
    expect(clampRotation(mid, 3)).toBe(mid);
  });
});

describe("isCommitted", () => {
  it("rejects a short pull and accepts a full one", () => {
    expect(isCommitted(rotationFor(5) * 0.3, 5)).toBe(false);
    expect(isCommitted(rotationFor(5), 5)).toBe(true);
  });

  it("commits at the threshold", () => {
    expect(isCommitted(rotationFor(5) * 0.7, 5)).toBe(true);
  });
});

describe("returnDuration", () => {
  it("takes longer the further the dial travelled", () => {
    expect(returnDuration(rotationFor(1))).toBeLessThan(returnDuration(rotationFor(0)));
  });

  it("stays within a sane animation range", () => {
    DIAL_ORDER.forEach((d) => {
      const ms = returnDuration(rotationFor(d));
      expect(ms).toBeGreaterThanOrEqual(380);
      expect(ms).toBeLessThanOrEqual(760);
    });
  });
});
