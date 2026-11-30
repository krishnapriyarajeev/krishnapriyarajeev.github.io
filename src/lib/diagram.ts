/**
 * Pure geometry for the architecture diagrams. No React, so it is unit tested
 * the same way as the dial geometry in angles.ts.
 */

export type Point = [number, number];

export type Tone = "core" | "model" | "store" | "external";

export type DiagramNode = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  tone: Tone;
  /** Highlighted as "built by me" in shared projects. */
  mine?: boolean;
};

export type DiagramEdge = {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  /** Elbow order when the boxes share no row or column: vertical-first (default) or horizontal-first. */
  route?: "vh" | "hv";
  /** Full manual path, used when the automatic route would cross a box. */
  points?: Point[];
};

export type DiagramZone = { label: string; x: number; y: number; w: number; h: number };

export type Diagram = {
  title: string;
  caption: string;
  width: number;
  height: number;
  zones: DiagramZone[];
  nodes: DiagramNode[];
  edges: DiagramEdge[];
};

/** Five-column grid shared by every diagram, so they read as one set. */
export const GRID = {
  width: 950,
  cols: [20, 210, 400, 590, 780],
  nodeW: 150,
  nodeH: 48,
} as const;

/** Text budgets that fit a default-width box at the rendered font sizes. */
export const LABEL_MAX = 19;
export const SUB_MAX = 23;

/** Smallest shared span (px) that still gets a straight connector. */
const MIN_OVERLAP = 8;

const centre = (n: DiagramNode): Point => [n.x + n.w / 2, n.y + n.h / 2];

export function routeEdge(a: DiagramNode, b: DiagramNode, edge: DiagramEdge): Point[] {
  if (edge.points) return edge.points;

  // Stacked boxes: one vertical line through the middle of the shared span.
  const left = Math.max(a.x, b.x);
  const right = Math.min(a.x + a.w, b.x + b.w);
  if (right - left >= MIN_OVERLAP) {
    const x = (left + right) / 2;
    return a.y < b.y ? [[x, a.y + a.h], [x, b.y]] : [[x, a.y], [x, b.y + b.h]];
  }

  // Side-by-side boxes: one horizontal line through the middle of the shared span.
  const top = Math.max(a.y, b.y);
  const bottom = Math.min(a.y + a.h, b.y + b.h);
  if (bottom - top >= MIN_OVERLAP) {
    const y = (top + bottom) / 2;
    return a.x < b.x ? [[a.x + a.w, y], [b.x, y]] : [[a.x, y], [b.x + b.w, y]];
  }

  const [ax, ay] = centre(a);
  const [bx, by] = centre(b);
  if (edge.route === "hv") {
    const sx = bx > ax ? a.x + a.w : a.x;
    const ey = by > ay ? b.y : b.y + b.h;
    return [[sx, ay], [bx, ay], [bx, ey]];
  }
  const sy = by > ay ? a.y + a.h : a.y;
  const ex = bx > ax ? b.x : b.x + b.w;
  return [[ax, sy], [ax, by], [ex, by]];
}

/** Midpoint of the longest segment: the calmest place for an edge label. */
export function labelAnchor(points: Point[]): Point {
  let best: Point = points[0];
  let bestLen = -1;
  for (let i = 1; i < points.length; i++) {
    const [x1, y1] = points[i - 1];
    const [x2, y2] = points[i];
    const len = Math.hypot(x2 - x1, y2 - y1);
    if (len > bestLen) {
      bestLen = len;
      best = [(x1 + x2) / 2, (y1 + y2) / 2];
    }
  }
  return best;
}

/** Does the segment pass through the inside of the box (edges excluded)? */
export function segmentHitsBox([x1, y1]: Point, [x2, y2]: Point, n: DiagramNode): boolean {
  const inset = 1;
  const minX = n.x + inset;
  const maxX = n.x + n.w - inset;
  const minY = n.y + inset;
  const maxY = n.y + n.h - inset;
  if (x1 === x2) {
    return x1 > minX && x1 < maxX && Math.max(y1, y2) > minY && Math.min(y1, y2) < maxY;
  }
  if (y1 === y2) {
    return y1 > minY && y1 < maxY && Math.max(x1, x2) > minX && Math.min(x1, x2) < maxX;
  }
  return false;
}

/** Plain-language summary for screen readers and crawlers. */
export function describeDiagram(d: Diagram): string {
  const byId = new Map(d.nodes.map((n) => [n.id, n]));
  const parts = d.nodes.map((n) => (n.sub ? `${n.label} (${n.sub})` : n.label));
  const links = d.edges.map((e) => {
    const from = byId.get(e.from)?.label ?? e.from;
    const to = byId.get(e.to)?.label ?? e.to;
    return e.label ? `${from} to ${to}, ${e.label}` : `${from} to ${to}`;
  });
  return `Components: ${parts.join("; ")}. Connections: ${links.join("; ")}.`;
}
