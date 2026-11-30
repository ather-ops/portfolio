import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { StarMark } from "./ui";
import type { CaseStudy } from "./projectData";

/* ── Work: the fan ────────────────────────────────────────────────────────
   After the reference, the work reads as one fanned row of cards rather than
   a grid: a saturated colour block per card, a big horizontal plinth holding
   a sculpted emblem, and quiet type above it. The row is cropped where the
   section ends, so the cards feel like part of a set running off the page.

   Emblems are drawn from each project's own shape — an agent loop, a
   retrieval lattice, a trend — so every card is different and nothing is a
   screenshot. Motion is macOS-flavoured: a spring lift, a lean toward the
   pointer, the emblem drifting on its own plane, and the whole fan easing
   outward from the centre on entry. */

type Tone = "pink" | "red" | "sage" | "blue" | "purple" | "orange" | "gold" | "ink";

/* A seeded integer per project, so a card's shape is stable across renders. */
function seedOf(slug: string) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) % 99991;
  return h;
}

/* ── Emblems ─────────────────────────────────────────────────────────────
   Each is a rounded, extruded-looking relief built from SVG: a soft body, an
   inner highlight, and a cast shadow. They read as modelled objects rather
   than as icons. */

function EmblemAgent({ seed }: { seed: number }) {
  const nodes = [
    { x: 26, y: 64 },
    { x: 74, y: 30 },
    { x: 118, y: 68 },
    { x: 62, y: 96 },
  ];
  return (
    <svg viewBox="0 0 150 130" className="aw-fan-emblem-svg" aria-hidden="true">
      <defs>
        <linearGradient id={`ag${seed}`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.85)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.25)" />
        </linearGradient>
      </defs>
      <g stroke="rgba(255,255,255,0.55)" strokeWidth="3.5" fill="none" strokeLinecap="round">
        <path d={`M${nodes[0].x} ${nodes[0].y} L${nodes[1].x} ${nodes[1].y} L${nodes[2].x} ${nodes[2].y} L${nodes[3].x} ${nodes[3].y} Z`} />
      </g>
      {nodes.map((n, i) => (
        <g key={i}>
          <circle cx={n.x + 2} cy={n.y + 4} r="13" fill="rgba(0,0,0,0.16)" />
          <circle cx={n.x} cy={n.y} r="13" fill={`url(#ag${seed})`} />
          <circle cx={n.x - 3} cy={n.y - 4} r="4.5" fill="rgba(255,255,255,0.7)" />
        </g>
      ))}
    </svg>
  );
}

function EmblemLattice({ seed }: { seed: number }) {
  const cols = 5;
  const rows = 4;
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const jitter = ((seed >> (r + c)) % 5) - 2;
      cells.push({ x: 18 + c * 29 + jitter, y: 20 + r * 30, d: (r + c) % 3 });
    }
  }
  return (
    <svg viewBox="0 0 150 130" className="aw-fan-emblem-svg" aria-hidden="true">
      {cells.map((cell, i) => (
        <g key={i} opacity={0.35 + cell.d * 0.22}>
          <rect x={cell.x + 2} y={cell.y + 3} width="17" height="17" rx="5" fill="rgba(0,0,0,0.16)" />
          <rect x={cell.x} y={cell.y} width="17" height="17" rx="5" fill="rgba(255,255,255,0.66)" />
          <rect x={cell.x + 2} y={cell.y + 2} width="6" height="5" rx="2.5" fill="rgba(255,255,255,0.9)" />
        </g>
      ))}
    </svg>
  );
}

function EmblemTrend({ seed }: { seed: number }) {
  const bars = Array.from({ length: 7 }, (_, i) => 22 + ((seed >> (i * 2)) % 70));
  return (
    <svg viewBox="0 0 150 130" className="aw-fan-emblem-svg" aria-hidden="true">
      {bars.map((h, i) => {
        const w = 13;
        const gap = 6;
        const x = 16 + i * (w + gap);
        const y = 112 - h;
        return (
          <g key={i}>
            <rect x={x + 2.5} y={y + 4} width={w} height={h} rx="6.5" fill="rgba(0,0,0,0.16)" />
            <rect x={x} y={y} width={w} height={h} rx="6.5" fill="rgba(255,255,255,0.62)" />
            <rect x={x + 2.5} y={y + 3} width={w - 5} height="7" rx="3.5" fill="rgba(255,255,255,0.85)" />
          </g>
        );
      })}
    </svg>
  );
}

function EmblemOrbit({ seed }: { seed: number }) {
  return (
    <svg viewBox="0 0 150 130" className="aw-fan-emblem-svg" aria-hidden="true">
      <g transform="rotate(-14 75 66)">
        <ellipse cx="77" cy="72" rx="52" ry="22" fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="9" />
        <ellipse cx="75" cy="68" rx="52" ry="22" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="8" />
      </g>
      <g transform="rotate(38 75 66)">
        <ellipse cx="77" cy="73" rx="30" ry="52" fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="9" />
        <ellipse cx="75" cy="69" rx="30" ry="52" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="8" />
      </g>
      <circle cx="77" cy="80" r="20" fill="rgba(0,0,0,0.18)" />
      <circle cx="75" cy="76" r="20" fill="rgba(255,255,255,0.75)" />
      <circle cx="69" cy="70" r="6.5" fill="rgba(255,255,255,0.95)" />
    </svg>
  );
}

function EmblemBloom({ seed }: { seed: number }) {
  const petals = 6;
  return (
    <svg viewBox="0 0 150 130" className="aw-fan-emblem-svg" aria-hidden="true">
      {Array.from({ length: petals }, (_, i) => {
        const a = (360 / petals) * i - 90;
        const rad = (a * Math.PI) / 180;
        const cx = 75 + Math.cos(rad) * 27;
        const cy = 66 + Math.sin(rad) * 27;
        return (
          <g key={i}>
            <ellipse cx={cx + 3} cy={cy + 4} rx="17" ry="24" fill="rgba(0,0,0,0.14)"
              transform={`rotate(${a + 90} ${cx + 3} ${cy + 4})`} />
            <ellipse cx={cx} cy={cy} rx="17" ry="24" fill="rgba(255,255,255,0.6)"
              transform={`rotate(${a + 90} ${cx} ${cy})`} />
          </g>
        );
      })}
      <circle cx="75" cy="66" r="16" fill="rgba(255,255,255,0.92)" />
      <circle cx="70" cy="60" r="5" fill="rgba(255,255,255,1)" />
    </svg>
  );
}

const EMBLEMS = [EmblemAgent, EmblemLattice, EmblemTrend, EmblemOrbit, EmblemBloom];

export function Emblem({ project, index }: { project: CaseStudy; index: number }) {
  const seed = seedOf(project.slug);
  const EmblemArt = EMBLEMS[index % EMBLEMS.length];
  return (
    <span className="aw-fan-emblem" aria-hidden="true">
      <span className="aw-fan-plinth">
        <EmblemArt seed={seed} />
      </span>
    </span>
  );
}

function useTilt() {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    el.style.setProperty("--rx", `${((0.5 - py) * 4).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((px - 0.5) * 5).toFixed(2)}deg`);
    el.style.setProperty("--dx", `${((px - 0.5) * -16).toFixed(1)}px`);
    el.style.setProperty("--dy", `${((py - 0.5) * -11).toFixed(1)}px`);
  };

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--dx", "0px");
    el.style.setProperty("--dy", "0px");
  };

  return { ref, onMove, onReset: reset };
}

const TONES: Tone[] = ["pink", "blue", "sage", "purple", "red", "gold", "orange", "ink"];

export function FanCard({
  project,
  total,
  index,
  tone,
}: {
  project: CaseStudy;
  total: string;
  index: number;
  tone?: Tone;
}) {
  const { ref, onMove, onReset } = useTilt();
  const resolved = tone ?? TONES[index % TONES.length];

  return (
    <div className="aw-fan-cell" style={{ ["--fan-i" as string]: index }}>
    <a
      ref={ref}
      href={`#/work/${project.slug}`}
      onPointerMove={onMove}
      onPointerLeave={onReset}
      onBlur={onReset}
      className={`aw-fan-card aw-fan-card--${resolved}`}
    >
      <span className="aw-fan-sheen" aria-hidden="true" />

      <div className="aw-fan-copy">
        <span className="aw-fan-meta">
          <span className="aw-fan-index">{project.index}</span>
          <span className="aw-fan-cat">{project.category}</span>
        </span>
        <h3 className="aw-fan-title">
          {project.title} <em className="aw-italic">{project.accent}</em>
        </h3>
        <span className="aw-fan-foot">
          <span className="aw-fan-year">{project.year}</span>
          <span className="aw-fan-go">
            <ArrowUpRight size={12} strokeWidth={2.2} />
          </span>
        </span>
      </div>

      <Emblem project={project} index={index} />

      <span className="aw-fan-count" aria-hidden="true">
        {project.index}
        <span>/{total}</span>
      </span>
    </a>
    </div>
  );
}

/* The case-study page keeps the same object, sized to the header. */
export function FanHeader({ project, total }: { project: CaseStudy; total: string }) {
  return (
    <div className="aw-fan-card aw-fan-card--header">
      <span className="aw-fan-copy">
        <span className="aw-fan-meta">
          <span className="aw-fan-index">{project.index}</span>
          <span className="aw-fan-cat">{project.category}</span>
        </span>
        <span className="aw-fan-name">{project.name}</span>
        <dl className="aw-fan-facts">
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Timeline</dt>
            <dd>{project.timeline}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{project.status}</dd>
          </div>
        </dl>
        <span className="aw-fan-foot">
          <span className="aw-fan-year">
            {project.year} · {project.index}
            <span className="aw-fan-of">/{total}</span>
          </span>
          <span className="aw-fan-brand">
            <StarMark size={9} /> Case study
          </span>
        </span>
      </span>
      <span className="aw-fan-metrics">
        {project.metrics.map((metric) => (
          <span key={metric.label}>
            <strong>{metric.value}</strong>
            <em>{metric.label}</em>
          </span>
        ))}
      </span>
    </div>
  );
}
