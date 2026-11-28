import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { StarMark } from "./ui";
import type { CaseStudy } from "./projectData";

/* ── Bento card ───────────────────────────────────────────────────────────
   The reference is a pastel bento board: soft saturated tiles in a rounded
   white shell, each holding a small mock of the thing it describes. Here the
   mock is a window onto the project's own measured facts — metrics, stack,
   status — drawn from the data, never a screenshot.

   Motion is macOS-flavoured: the tile lifts on a spring, leans toward the
   pointer, and its inner mock drifts at a different rate for depth. A soft
   highlight follows the cursor. All of it collapses under reduced-motion. */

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
    el.style.setProperty("--rx", `${((0.5 - py) * 5).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((px - 0.5) * 6).toFixed(2)}deg`);
    el.style.setProperty("--dx", `${((px - 0.5) * -14).toFixed(1)}px`);
    el.style.setProperty("--dy", `${((py - 0.5) * -10).toFixed(1)}px`);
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

/* A compact "measured facts" board: the visual inside the tile. */
function MockMetrics({ project }: { project: CaseStudy }) {
  const [first, second, third] = project.metrics;
  let seed = 0;
  for (let i = 0; i < project.slug.length; i++) seed = (seed * 31 + project.slug.charCodeAt(i)) % 9973;
  const bars = [0, 1, 2].map((i) => ({ width: 40 + ((seed >> (i * 3)) % 54) }));

  return (
    <div className="aw-bn-mock aw-bn-mock--metrics" aria-hidden="true">
      <span className="aw-bn-mock-top">
        <span className="aw-bn-mock-dot" />
        <span className="aw-bn-mock-name">{project.name}</span>
        <span className="aw-bn-mock-live">{project.status}</span>
      </span>
      <span className="aw-bn-mock-grid">
        {[first, second, third].filter(Boolean).map((metric) => (
          <span key={metric.label} className="aw-bn-mock-cell">
            <strong>{metric.value}</strong>
            <em>{metric.label}</em>
          </span>
        ))}
      </span>
      <span className="aw-bn-mock-bars">
        {bars.map((bar, i) => (
          <span key={i} style={{ ["--w" as string]: `${bar.width}%`, ["--i" as string]: i }} />
        ))}
      </span>
    </div>
  );
}

/* A small chart board for the wide tile. */
function MockBoard({ project }: { project: CaseStudy }) {
  let hash = 0;
  for (let i = 0; i < project.slug.length; i++) hash = (hash * 31 + project.slug.charCodeAt(i)) % 9973;
  const bars = Array.from({ length: 9 }, (_, i) => 26 + ((hash >> i) % 62) + (i % 3) * 6);

  return (
    <div className="aw-bn-mock aw-bn-mock--board" aria-hidden="true">
      <span className="aw-bn-board-head">
        <span className="aw-bn-mock-name">{project.category}</span>
        <span className="aw-bn-mock-live">{project.year}</span>
      </span>
      <span className="aw-bn-board-chart">
        {bars.map((h, i) => (
          <span key={i} style={{ ["--h" as string]: `${h}%`, ["--i" as string]: i }} />
        ))}
      </span>
      <span className="aw-bn-board-foot">
        {project.metrics.slice(0, 3).map((metric) => (
          <span key={metric.label}>
            <strong>{metric.value}</strong> {metric.label}
          </span>
        ))}
      </span>
    </div>
  );
}

export function BentoTile({
  project,
  total,
  size = "md",
}: {
  project: CaseStudy;
  total: string;
  size?: "md" | "wide";
}) {
  const { ref, onMove, onReset } = useTilt();
  const mock = size === "wide" ? <MockBoard project={project} /> : <MockMetrics project={project} />;

  return (
    <div className="aw-bn-rise">
    <a
      ref={ref}
      href={`#/work/${project.slug}`}
      onPointerMove={onMove}
      onPointerLeave={onReset}
      onBlur={onReset}
      className={`aw-bn aw-bn--${project.tint} aw-bn--${size}`}
    >
      <span className="aw-bn-sheen" aria-hidden="true" />
      <div className="aw-bn-copy">
        <span className="aw-bn-meta">
          <span className="aw-bn-index">{project.index}</span>
          <span className="aw-bn-cat">{project.category}</span>
        </span>
        <h3 className="aw-bn-title">
          {project.title} <em className="aw-italic">{project.accent}</em>
        </h3>
        <p className="aw-bn-sum">{project.summary}</p>
      </div>
      {mock}
      <span className="aw-bn-foot">
        <span className="aw-bn-year">
          {project.year} · <span className="aw-bn-of">{project.index}</span>
          <span className="aw-bn-of">/{total}</span>
        </span>
        <span className="aw-bn-go">
          <ArrowUpRight size={13} strokeWidth={2} />
        </span>
      </span>
    </a>
    </div>
  );
}

/* The case-study page header keeps the same object, with facts instead of a mock. */
export function BentoHeader({ project, total }: { project: CaseStudy; total: string }) {
  return (
    <div className={`aw-bn aw-bn--${project.tint} aw-bn--case`}>
      <span className="aw-bn-sheen" aria-hidden="true" />
      <div className="aw-bn-copy">
        <span className="aw-bn-meta">
          <span className="aw-bn-index">{project.index}</span>
          <span className="aw-bn-cat">{project.name}</span>
        </span>
        <dl className="aw-bn-facts">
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
        <span className="aw-bn-foot">
          <span className="aw-bn-year">
            {project.year} · {project.index}
            <span className="aw-bn-of">/{total}</span>
          </span>
          <span className="aw-bn-brand">
            <StarMark size={9} /> Case study
          </span>
        </span>
      </div>
      <MockMetrics project={project} />
    </div>
  );
}
