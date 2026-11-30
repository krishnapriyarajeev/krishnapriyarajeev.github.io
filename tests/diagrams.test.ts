import { describe, expect, it } from "vitest";
import { diagrams } from "../src/data/diagrams";
import { projects } from "../src/data/projects";
import {
  GRID,
  LABEL_MAX,
  SUB_MAX,
  describeDiagram,
  labelAnchor,
  routeEdge,
  segmentHitsBox,
  type DiagramNode,
} from "../src/lib/diagram";

const box = (id: string, x: number, y: number, w = 150, h = 48): DiagramNode => ({
  id,
  x,
  y,
  w,
  h,
  label: id,
  tone: "core",
});

/** Space kept free at the bottom of every diagram for the legend. */
const LEGEND_SPACE = 36;

describe("routeEdge", () => {
  it("draws a straight horizontal line between boxes in one row", () => {
    expect(routeEdge(box("a", 20, 56), box("b", 210, 56), { from: "a", to: "b" })).toEqual([
      [170, 80],
      [210, 80],
    ]);
  });

  it("draws a straight vertical line between stacked boxes, in either direction", () => {
    expect(routeEdge(box("a", 20, 56), box("b", 20, 138), { from: "a", to: "b" })).toEqual([
      [95, 104],
      [95, 138],
    ]);
    expect(routeEdge(box("a", 20, 138), box("b", 20, 56), { from: "a", to: "b" })).toEqual([
      [95, 138],
      [95, 104],
    ]);
  });

  it("bends vertical-first by default and horizontal-first on request", () => {
    const a = box("a", 20, 56);
    const b = box("b", 210, 138);
    expect(routeEdge(a, b, { from: "a", to: "b" })).toEqual([
      [95, 104],
      [95, 162],
      [210, 162],
    ]);
    expect(routeEdge(a, b, { from: "a", to: "b", route: "hv" })).toEqual([
      [170, 80],
      [285, 80],
      [285, 138],
    ]);
  });

  it("uses manual points when given", () => {
    const points: [number, number][] = [
      [1, 2],
      [3, 4],
    ];
    expect(routeEdge(box("a", 0, 0), box("b", 500, 500), { from: "a", to: "b", points })).toBe(
      points,
    );
  });
});

describe("labelAnchor", () => {
  it("picks the middle of the longest segment", () => {
    expect(
      labelAnchor([
        [0, 0],
        [0, 10],
        [100, 10],
      ]),
    ).toEqual([50, 10]);
  });
});

describe("every project has a diagram", () => {
  it.each(projects.map((p) => p.slug))("%s", (slug) => {
    expect(diagrams[slug]).toBeDefined();
  });

  it("has no diagram without a project", () => {
    const slugs = new Set(projects.map((p) => p.slug));
    expect(Object.keys(diagrams).filter((k) => !slugs.has(k))).toEqual([]);
  });
});

describe.each(Object.entries(diagrams))("diagram %s", (_slug, d) => {
  const byId = new Map(d.nodes.map((n) => [n.id, n]));

  it("has unique node ids and edges between real nodes", () => {
    expect(byId.size).toBe(d.nodes.length);
    for (const e of d.edges) {
      expect(byId.has(e.from), `${e.from} exists`).toBe(true);
      expect(byId.has(e.to), `${e.to} exists`).toBe(true);
    }
  });

  it("keeps every box inside the canvas and above the legend", () => {
    expect(d.width).toBe(GRID.width);
    for (const n of d.nodes) {
      expect(n.x, n.id).toBeGreaterThanOrEqual(0);
      expect(n.x + n.w, n.id).toBeLessThanOrEqual(d.width);
      expect(n.y, n.id).toBeGreaterThanOrEqual(0);
      expect(n.y + n.h, n.id).toBeLessThanOrEqual(d.height - LEGEND_SPACE);
    }
  });

  it("never overlaps two boxes", () => {
    for (const a of d.nodes) {
      for (const b of d.nodes) {
        if (a === b) continue;
        const overlap =
          a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
        expect(overlap, `${a.id} overlaps ${b.id}`).toBe(false);
      }
    }
  });

  it("keeps text inside its box", () => {
    for (const n of d.nodes) {
      const scale = n.w / GRID.nodeW;
      expect(n.label.length, n.label).toBeLessThanOrEqual(Math.floor(LABEL_MAX * scale));
      if (n.sub) expect(n.sub.length, n.sub).toBeLessThanOrEqual(Math.floor(SUB_MAX * scale));
    }
  });

  it("never routes a line through a box it does not connect", () => {
    for (const e of d.edges) {
      const pts = routeEdge(byId.get(e.from)!, byId.get(e.to)!, e);
      for (let i = 1; i < pts.length; i++) {
        for (const n of d.nodes) {
          if (n.id === e.from || n.id === e.to) continue;
          expect(segmentHitsBox(pts[i - 1], pts[i], n), `${e.from}→${e.to} crosses ${n.id}`).toBe(
            false,
          );
        }
      }
    }
  });

  it("describes itself for screen readers", () => {
    const text = describeDiagram(d);
    for (const n of d.nodes) expect(text).toContain(n.label);
  });
});
