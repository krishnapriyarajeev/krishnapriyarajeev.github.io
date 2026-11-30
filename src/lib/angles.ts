/**
 * Pure geometry for the rotary dial.
 *
 * Dial layout: 10 finger holes on a circle. Digit 1 sits nearest the finger stop,
 * 0 sits furthest, exactly as on a real GPO/Western Electric dial. To dial a digit
 * you rotate it clockwise to the finger stop, then release; the dial sweeps back.
 *
 * Angles are degrees, clockwise-positive, 0 = 12 o'clock.
 */

/** Dial order around the face, starting nearest the stop. */
export const DIAL_ORDER = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0] as const;

/**
 * Angle of the first hole (digit 1), at roughly 3 o'clock. Holes run
 * *anticlockwise* as the digits increase, so 1 ends up nearest the finger stop
 * and 0 furthest from it — the layout of a real GPO/Western Electric dial.
 */
const FIRST_HOLE_ANGLE = 90;
/** Angular gap between adjacent holes. */
const HOLE_STEP = 30;
/**
 * The finger stop sits at about 4 o'clock, where the hand naturally pulls to.
 * Every digit rotates clockwise until its hole reaches this angle.
 */
export const FINGER_STOP_ANGLE = 120;

/** Resting angle of a digit's hole on the dial face. */
export function holeAngle(digit: number): number {
  const index = DIAL_ORDER.indexOf(digit as (typeof DIAL_ORDER)[number]);
  if (index < 0) throw new Error(`Not a dial digit: ${digit}`);
  return normalize(FIRST_HOLE_ANGLE - index * HOLE_STEP);
}

/**
 * How far the dial must rotate clockwise for `digit` to reach the finger stop.
 * Digit 1 sits just short of the stop and barely travels; 0 sits furthest round
 * the face and travels almost a full sweep — which is why dialing 0 takes
 * noticeably longer than dialing 1 on a real phone.
 */
export function rotationFor(digit: number): number {
  return normalize(FINGER_STOP_ANGLE - holeAngle(digit));
}

/** Position of a hole's centre, for laying out the SVG. */
export function holePosition(digit: number, radius: number): { x: number; y: number } {
  const rad = ((holeAngle(digit) - 90) * Math.PI) / 180;
  return { x: Math.cos(rad) * radius, y: Math.sin(rad) * radius };
}

/** Angle from dial centre to a point, in the same clockwise-from-12 convention. */
export function pointerAngle(cx: number, cy: number, px: number, py: number): number {
  const deg = (Math.atan2(py - cy, px - cx) * 180) / Math.PI + 90;
  return normalize(deg);
}

/** Wrap any angle into [0, 360). */
export function normalize(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

/**
 * Shortest signed difference `to - from`, in (-180, 180].
 * Used to accumulate drag rotation across the 0/360 seam without a jump.
 */
export function angleDelta(from: number, to: number): number {
  let d = normalize(to) - normalize(from);
  if (d > 180) d -= 360;
  if (d <= -180) d += 360;
  return d;
}

/**
 * Clamp dial rotation to the physical range: it cannot rotate backwards past
 * rest, nor past the finger stop for the digit being dialled.
 */
export function clampRotation(rotation: number, digit: number): number {
  const max = rotationFor(digit);
  if (rotation < 0) return 0;
  if (rotation > max) return max;
  return rotation;
}

/** A dial is committed once it has travelled most of the way to the stop. */
export const COMMIT_FRACTION = 0.7;

export function isCommitted(rotation: number, digit: number): boolean {
  const required = rotationFor(digit) * COMMIT_FRACTION;
  return rotation >= required;
}

/**
 * Return-sweep duration in ms, proportional to distance travelled —
 * the mechanical feel comes from 0 taking longer to return than 1.
 */
export function returnDuration(rotation: number): number {
  const MIN = 380;
  const MAX = 760;
  const fraction = Math.min(rotation / FINGER_STOP_ANGLE, 1);
  return Math.round(MIN + (MAX - MIN) * fraction);
}
