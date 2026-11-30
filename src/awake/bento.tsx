import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { StarMark } from "./ui";
import type { CaseStudy } from "./projectData";

/* ── Work: simple white cards ─────────────────────────────────────────────
   The same object as the profile board: a white card, a small grey chip,
   the title, the summary, and a quiet foot. No colour block, no emblem —
   the copy does the work, and fifteen of them still read as one system. */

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
  };

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "0%");
  };

  return { ref, onMove, onReset: reset };
}

export function WorkCard({
  project,
  total,
  index,
  featured = false,
}: {
  project: CaseStudy;
  total: string;
  index: number;
  featured?: boolean;
}) {
  const { ref, onMove, onReset } = useTilt();

  return (
    <a
      ref={ref}
      href={`#/work/${project.slug}`}
      onPointerMove={onMove}
      onPointerLeave={onReset}
      onBlur={onReset}
      className={`aw-wc${featured ? " aw-wc--featured" : ""}`}
      style={{ ["--wc-i" as string]: index }}
    >
      <span className="aw-wc-sheen" aria-hidden="true" />

      <span className="aw-wc-chip">{project.category}</span>

      <h3 className="aw-wc-title">
        {project.title} <em className="aw-italic">{project.accent}</em>
      </h3>

      <p className="aw-wc-sum">{project.summary}</p>

      {featured && (
        <div className="aw-wc-metrics">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
      )}

      <span className="aw-wc-foot">
        <span className="aw-wc-meta">
          {project.index}
          <span className="aw-wc-of">/{total}</span>
          <span className="aw-wc-sep">·</span>
          {project.year}
        </span>
        <span className="aw-wc-go">
          <ArrowUpRight size={12} strokeWidth={2.2} />
        </span>
      </span>
    </a>
  );
}

/* The case-study page keeps the same object, carrying the project's facts. */
export function WorkHeader({ project, total }: { project: CaseStudy; total: string }) {
  return (
    <div className="aw-wc aw-wc--header">
      <span className="aw-wc-chip">{project.category}</span>

      <h3 className="aw-wc-title">{project.name}</h3>

      <dl className="aw-wc-facts">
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

      <span className="aw-wc-foot">
        <span className="aw-wc-meta">
          {project.index}
          <span className="aw-wc-of">/{total}</span>
          <span className="aw-wc-sep">·</span>
          {project.year}
        </span>
        <span className="aw-wc-brand">
          <StarMark size={9} /> Case study
        </span>
      </span>
    </div>
  );
}
