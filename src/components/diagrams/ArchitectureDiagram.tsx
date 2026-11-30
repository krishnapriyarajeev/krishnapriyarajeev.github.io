/**
 * Hand-authored inline SVG architecture diagrams. Layout lives in
 * src/data/diagrams.ts; routing lives in src/lib/diagram.ts. Text is real
 * text (crawlable and selectable), and no dependency ships to the client.
 */

import { diagrams } from "@/data/diagrams";
import {
  describeDiagram,
  labelAnchor,
  routeEdge,
  type DiagramNode,
  type Tone,
} from "@/lib/diagram";

const BOX: Record<Tone, string> = {
  core: "fill-ink-3 stroke-brass/45",
  model: "fill-brass/10 stroke-brass/80",
  store: "fill-ink-2 stroke-signal/70",
  external: "fill-transparent stroke-cream/30",
};

const LEGEND: { tone: Tone; label: string }[] = [
  { tone: "core", label: "Service" },
  { tone: "model", label: "Model / LLM" },
  { tone: "store", label: "Data store" },
  { tone: "external", label: "External" },
];

function Box({ n }: { n: DiagramNode }) {
  const cx = n.x + n.w / 2;
  const cy = n.y + n.h / 2;
  return (
    <g>
      <rect
        x={n.x}
        y={n.y}
        width={n.w}
        height={n.h}
        rx={n.tone === "store" ? 10 : 5}
        strokeWidth={1.2}
        strokeDasharray={n.tone === "external" ? "4 3" : undefined}
        className={BOX[n.tone]}
      />
      {n.tone === "store" && (
        <line
          x1={n.x + 8}
          x2={n.x + n.w - 8}
          y1={n.y + 6}
          y2={n.y + 6}
          strokeWidth={1}
          className="stroke-signal/40"
        />
      )}
      {n.mine && <circle cx={n.x + n.w - 9} cy={n.y + 9} r={3.5} className="fill-signal" />}
      <text
        x={cx}
        y={n.sub ? cy - 3 : cy + 4}
        textAnchor="middle"
        className="fill-cream font-display text-[12px] font-semibold"
      >
        {n.label}
      </text>
      {n.sub && (
        <text
          x={cx}
          y={cy + 13}
          textAnchor="middle"
          className="fill-cream-faint font-mono text-[9.5px]"
        >
          {n.sub}
        </text>
      )}
    </g>
  );
}

export function ArchitectureDiagram({ id }: { id: string }) {
  // One diagram per page, so the slug is a unique enough id prefix.
  const uid = `dg-${id}`;
  const d = diagrams[id];
  if (!d) return null;

  const byId = new Map(d.nodes.map((n) => [n.id, n]));
  const hasMine = d.nodes.some((n) => n.mine);
  const arrow = `arrow-${uid}`;
  const legendY = d.height - 20;

  return (
    <figure className="my-8">
      <div className="overflow-x-auto rounded-lg border border-cream/10 bg-ink-2/40 p-3 sm:p-4">
        <svg
          viewBox={`0 0 ${d.width} ${d.height}`}
          role="img"
          aria-labelledby={`${uid}-t ${uid}-d`}
          className="block h-auto w-full min-w-[760px]"
        >
          <title id={`${uid}-t`}>{d.title}</title>
          <desc id={`${uid}-d`}>{describeDiagram(d)}</desc>
          <defs>
            <marker
              id={arrow}
              viewBox="0 0 10 10"
              refX={9}
              refY={5}
              markerWidth={7}
              markerHeight={7}
              orient="auto-start-reverse"
            >
              <path d="M0,1 L9,5 L0,9 z" className="fill-brass/80" />
            </marker>
          </defs>

          {d.zones.map((z) => (
            <g key={z.label}>
              <rect
                x={z.x}
                y={z.y}
                width={z.w}
                height={z.h}
                rx={8}
                strokeDasharray="2 4"
                className="fill-cream/[0.02] stroke-cream/15"
              />
              <text
                x={z.x + 10}
                y={z.y + 16}
                className="fill-cream-faint font-mono text-[9.5px] uppercase tracking-[0.12em]"
              >
                {z.label}
              </text>
            </g>
          ))}

          {d.edges.map((e) => {
            const a = byId.get(e.from);
            const b = byId.get(e.to);
            if (!a || !b) return null;
            const pts = routeEdge(a, b, e);
            const [lx, ly] = labelAnchor(pts);
            const lw = e.label ? e.label.length * 5.9 + 10 : 0;
            return (
              <g key={`${e.from}-${e.to}`}>
                <polyline
                  points={pts.map((p) => p.join(",")).join(" ")}
                  fill="none"
                  strokeWidth={1.3}
                  strokeDasharray={e.dashed ? "5 4" : undefined}
                  markerEnd={`url(#${arrow})`}
                  className="stroke-brass/60"
                />
                {e.label && (
                  <g>
                    <rect
                      x={lx - lw / 2}
                      y={ly - 7.5}
                      width={lw}
                      height={15}
                      rx={3}
                      className="fill-ink-2"
                    />
                    <text
                      x={lx}
                      y={ly + 3.5}
                      textAnchor="middle"
                      className="fill-cream-dim font-mono text-[9.5px]"
                    >
                      {e.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {d.nodes.map((n) => (
            <Box key={n.id} n={n} />
          ))}

          <g aria-hidden="true">
            {LEGEND.map((l, i) => (
              <g key={l.tone} transform={`translate(${20 + i * 130}, ${legendY})`}>
                <rect
                  width={14}
                  height={10}
                  y={-8}
                  rx={l.tone === "store" ? 4 : 2}
                  strokeWidth={1.2}
                  strokeDasharray={l.tone === "external" ? "3 2" : undefined}
                  className={BOX[l.tone]}
                />
                <text x={20} y={1} className="fill-cream-faint font-mono text-[9.5px]">
                  {l.label}
                </text>
              </g>
            ))}
            {hasMine && (
              <g transform={`translate(${20 + LEGEND.length * 130}, ${legendY})`}>
                <circle cx={7} cy={-3} r={3.5} className="fill-signal" />
                <text x={20} y={1} className="fill-cream-faint font-mono text-[9.5px]">
                  Built by me
                </text>
              </g>
            )}
          </g>
        </svg>
      </div>
      <figcaption className="mt-2.5 font-mono text-[11px] leading-relaxed text-cream-faint">
        {d.caption}
        <span className="sm:hidden"> Scroll sideways to see the whole diagram.</span>
      </figcaption>
    </figure>
  );
}
