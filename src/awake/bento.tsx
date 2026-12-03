import { ArrowUpRight } from "lucide-react";
import { StarMark } from "./ui";
import type { CaseStudy, CaseTint } from "./projectData";

/* ── Work: the reference card ─────────────────────────────────────────────
   Straight off the poster: a warm card on warmer paper, the number, the
   title, three lines of copy and a black arrow at the foot — with a soft
   gradient still life bleeding off the right edge. Nothing is a screenshot;
   every scene is drawn from gradients and rounded shapes. */

type ArtKind = "panes" | "orb" | "slabs" | "window" | "hill";

/* a scene per project, chosen to suit what the build actually is */
const ART: Record<string, ArtKind> = {
  "paypal-copilot": "orb",
  "amazn-ai": "panes",
  "xpect-ai": "panes",
  pulsemesh: "window",
  "hospital-sql": "slabs",
  "ml-from-scratch": "slabs",
  "house-price-predictor": "slabs",
  "spam-detector": "window",
  "customer-churn": "hill",
  "rain-predictor": "hill",
  "cafe-sales-analysis": "slabs",
  "decision-trees-forest": "panes",
  "atlas-agent": "orb",
  "atherva-automations": "window",
  portfolio: "window",
};

const FALLBACK: Record<CaseTint, ArtKind> = {
  blue: "panes",
  lav: "orb",
  peach: "slabs",
  green: "hill",
  dark: "window",
};

const ART_LABELS: Record<string, [string, string, string]> = {
  orb: ["Route", "Call", "Answer"],
  window: ["Live", "Tested", "Shipped"],
};

function Art({ kind }: { kind: ArtKind }) {
  if (kind === "panes")
    return (
      <span className="aw-art aw-art--panes" aria-hidden="true">
        {Array.from({ length: 7 }).map((_, i) => (
          <i key={i} style={{ ["--i" as string]: i }} />
        ))}
      </span>
    );

  if (kind === "orb")
    return (
      <span className="aw-art aw-art--orb" aria-hidden="true">
        <b />
        <span className="aw-art-pills">
          <s />
          <span>
            <i />
            {ART_LABELS.orb[0]}
          </span>
          <span>
            <i />
            {ART_LABELS.orb[1]}
          </span>
          <span>
            <i />
            {ART_LABELS.orb[2]}
          </span>
        </span>
      </span>
    );

  if (kind === "slabs")
    return (
      <span className="aw-art aw-art--slabs" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
    );

  if (kind === "window")
    return (
      <span className="aw-art aw-art--window" aria-hidden="true">
        <span className="aw-art-winbar">
          <i />
          <i />
          <i />
          <s />
        </span>
        <span className="aw-art-winmark">
          <StarMark size={13} />
        </span>
        <span className="aw-art-winrow aw-art-winrow--1" />
        <span className="aw-art-winrow aw-art-winrow--2" />
        <span className="aw-art-winrow aw-art-winrow--3" />
      </span>
    );

  return (
    <span className="aw-art aw-art--hill" aria-hidden="true">
      <i />
      <b />
    </span>
  );
}

export function WorkCard({
  project,
  total,
  index,
}: {
  project: CaseStudy;
  total: string;
  index: number;
}) {
  const art = ART[project.slug] ?? FALLBACK[project.tint];

  return (
    <a
      href={`#/work/${project.slug}`}
      className={`aw-wc aw-wc--${art}`}
      style={{ ["--wc-i" as string]: index }}
    >
      <Art kind={art} />

      <span className="aw-wc-body">
        <span className="aw-wc-index">{project.index}</span>

        <h3 className="aw-wc-title">
          {project.title} <em className="aw-italic">{project.accent}</em>
        </h3>

        <p className="aw-wc-sum">{project.summary}</p>

        <span className="aw-wc-go">
          <ArrowUpRight size={13} strokeWidth={2.1} />
        </span>
      </span>
    </a>
  );
}

/* The case-study page carries the same card language, facts instead of art. */
export function WorkHeader({ project, total }: { project: CaseStudy; total: string }) {
  return (
    <div className="aw-wc aw-wc--facts">
      <span className="aw-wc-body">
        <span className="aw-wc-index">
          {project.index} / {total}
        </span>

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

        <span className="aw-wc-brand">
          <StarMark size={9} /> Case study
        </span>
      </span>
    </div>
  );
}
