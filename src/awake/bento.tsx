import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { StarMark } from "./ui";
import type { CaseStudy, CaseTint } from "./projectData";

/* ── Work: tickets pinned to a grid ───────────────────────────────────────
   Straight off the reference poster: graph paper, and each case study is a
   perforated ticket with a pin through it. The perforation is a mask — two
   repeating punched edges plus a half-circle notch centred on each side —
   and the pin is drawn transparently over the card's top edge.
   Rotations come from the index so the wall hangs a touch unevenly. */

const ROTATIONS = [-1.5, 0.9, -0.6, 1.2, -0.9, 0.7, -1.3, 1.0, -0.5, 1.3, -0.8, 0.6];

/* a tack head per project tint: highlight, body, shade */
const PIN_TONES: Record<CaseTint, [string, string, string]> = {
  blue: ["#cdefff", "#5cc6f9", "#1176c9"],
  lav: ["#e6dcff", "#a78bff", "#5b3fd6"],
  green: ["#d5f7e3", "#6fd39b", "#20875a"],
  peach: ["#ffeedd", "#ffb36a", "#d96f18"],
  dark: ["#c9d6ff", "#6d80e8", "#26357f"],
};

function useSheen() {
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

function Pin({ tint }: { tint: CaseTint }) {
  const [light, mid, deep] = PIN_TONES[tint];
  const id = `awPin-${tint}`;

  return (
    <span className="aw-wc-pin" aria-hidden="true">
      <svg viewBox="0 0 30 40" width="30" height="40">
        <defs>
          <radialGradient id={`${id}-head`} cx="34%" cy="26%" r="78%">
            <stop offset="0" stopColor={light} />
            <stop offset=".36" stopColor={mid} />
            <stop offset=".74" stopColor={deep} />
            <stop offset="1" stopColor="#0a1626" />
          </radialGradient>
          <linearGradient id={`${id}-needle`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#28384c" />
            <stop offset=".45" stopColor="#a3b8cb" />
            <stop offset="1" stopColor="#1a2734" />
          </linearGradient>
          <filter id={`${id}-sh`} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="2.4" />
          </filter>
        </defs>
        <ellipse cx="16.5" cy="16" rx="11" ry="9" fill={deep} opacity=".26" filter={`url(#${id}-sh)`} />
        <path d="M15 16.5 12.4 33.6l2.7 4.6 2.6-4.6-2.7-17.1Z" fill={`url(#${id}-needle)`} />
        <ellipse cx="14" cy="14.4" rx="10.4" ry="9.4" fill={`url(#${id}-head)`} />
        <ellipse cx="14" cy="14.4" rx="10.4" ry="9.4" fill="none" stroke="#0a1626" strokeOpacity=".3" />
        <ellipse cx="10.6" cy="10.4" rx="4" ry="2.7" fill="#fff" opacity=".82" transform="rotate(-18 10.6 10.4)" />
        <ellipse cx="14" cy="21.4" rx="6.2" ry="1.8" fill="#06131f" opacity=".3" />
      </svg>
    </span>
  );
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
  const { ref, onMove, onReset } = useSheen();
  const tint: CaseTint = project.tint;

  return (
    <div
      className="aw-wc-tilt"
      style={{ ["--wc-rot" as string]: `${ROTATIONS[index % ROTATIONS.length]}deg` }}
    >
      <Pin tint={tint} />
      <a
        ref={ref}
        href={`#/work/${project.slug}`}
        onPointerMove={onMove}
        onPointerLeave={onReset}
        onBlur={onReset}
        className={`aw-wc aw-wc--${tint}${featured ? " aw-wc--featured" : ""}`}
        style={{ ["--wc-i" as string]: index }}
      >
        <span className="aw-wc-sheen" aria-hidden="true" />
        <span className="aw-wc-ghost" aria-hidden="true">
          {project.index}
        </span>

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
    </div>
  );
}

/* The case-study page keeps the same ticket, carrying the project's facts. */
export function WorkHeader({ project, total }: { project: CaseStudy; total: string }) {
  return (
    <div className="aw-wc-tilt aw-wc-tilt--flat">
      <Pin tint={project.tint} />
      <div className={`aw-wc aw-wc--${project.tint} aw-wc--header`}>
        <span className="aw-wc-ghost" aria-hidden="true">
          {project.index}
        </span>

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
    </div>
  );
}
