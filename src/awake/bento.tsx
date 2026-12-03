import { ArrowRight } from "lucide-react";
import { StarMark } from "./ui";
import type { CaseStudy, CaseTint } from "./projectData";

/* ── Work: the reference card ─────────────────────────────────────────────
   Straight off the poster: a warm card on warmer paper, the number, the
   title, three lines of copy and a black arrow at the foot — with a soft
   gradient still life bleeding off the right edge. Nothing is a screenshot;
   every scene is drawn from gradients and rounded shapes. */

type ArtKind = "panes" | "orb" | "tote" | "slabs" | "window" | "hill";

/* a scene per project, chosen to suit what the build actually is */
const ART: Record<string, ArtKind> = {
  "paypal-copilot": "orb",
  "amazn-ai": "panes",
  "xpect-ai": "panes",
  pulsemesh: "window",
  "hospital-sql": "slabs",
  "ml-from-scratch": "slabs",
  "house-price-predictor": "tote",
  "spam-detector": "window",
  "customer-churn": "hill",
  "rain-predictor": "hill",
  "cafe-sales-analysis": "slabs",
  "decision-trees-forest": "panes",
  "atlas-agent": "orb",
  "atherva-automations": "window",
  portfolio: "tote",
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
        <svg className="aw-orb" viewBox="0 0 120 120">
          <defs>
            <radialGradient id="awOrbBody" cx="38%" cy="34%" r="72%">
              <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
              <stop offset=".18" stopColor="#f6e9ff" />
              <stop offset=".42" stopColor="#e6b7e8" />
              <stop offset=".66" stopColor="#cfa6f5" />
              <stop offset=".86" stopColor="#a8bcff" />
              <stop offset="1" stopColor="#dfeaff" />
            </radialGradient>
            <radialGradient id="awOrbGlow" cx="70%" cy="76%" r="46%">
              <stop offset="0" stopColor="#ff9ec4" stopOpacity=".75" />
              <stop offset="1" stopColor="#ff9ec4" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="58" fill="url(#awOrbBody)" />
          <circle cx="60" cy="60" r="58" fill="url(#awOrbGlow)" />
          {/* the specular sits top-left, where the light comes from */}
          <ellipse cx="40" cy="27" rx="17" ry="10" fill="#fff" opacity=".9" transform="rotate(-20 40 27)" />
          <ellipse cx="36" cy="25" rx="7" ry="4" fill="#fff" transform="rotate(-20 36 25)" />
          {/* rim light down the right, and a bounce at the foot */}
          <circle cx="60" cy="60" r="57" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="1.6" />
          <path d="M104 78a52 52 0 0 1-30 22" stroke="#fff" strokeOpacity=".45" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </svg>
        <span className="aw-art-pills">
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

  if (kind === "tote")
    return (
      <span className="aw-art aw-art--tote" aria-hidden="true">
        <svg className="aw-tote" viewBox="0 0 220 220" preserveAspectRatio="xMaxYMax meet">
          <defs>
            <linearGradient id="awToteBody" x1=".06" y1=".1" x2="1" y2="1">
              <stop offset="0" stopColor="#ffa8c6" />
              <stop offset=".26" stopColor="#ffbed6" />
              <stop offset=".5" stopColor="#f3d3f3" />
              <stop offset=".72" stopColor="#d5ddff" />
              <stop offset=".9" stopColor="#b9e8fb" />
              <stop offset="1" stopColor="#dcf2c8" />
            </linearGradient>
            <linearGradient id="awToteHandle" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#ffb5cd" />
              <stop offset=".45" stopColor="#e8d8ff" />
              <stop offset="1" stopColor="#c3e9fc" />
            </linearGradient>
            <linearGradient id="awToteFold" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity=".55" />
              <stop offset=".45" stopColor="#fff" stopOpacity="0" />
              <stop offset=".75" stopColor="#fff" stopOpacity=".3" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* the handle: a soft arch behind the bag */}
          <path
            d="M78 96V74a36 36 0 0 1 72 0v22"
            fill="none"
            stroke="url(#awToteHandle)"
            strokeWidth="10"
            strokeLinecap="round"
            opacity=".95"
          />
          {/* the bag: a soft-shouldered tote, wider at the top */}
          <path
            d="M36 96c0-5 4-9 9-9h140c5 0 9 4 9 9l-9 92c-.6 6-5.6 10-11.6 10H58.6c-6 0-11-4-11.6-10z"
            fill="url(#awToteBody)"
          />
          <path
            d="M36 96c0-5 4-9 9-9h140c5 0 9 4 9 9l-9 92c-.6 6-5.6 10-11.6 10H58.6c-6 0-11-4-11.6-10z"
            fill="url(#awToteFold)"
          />
          {/* cloth: two soft creases, no hard rim */}
          <path d="M74 96c3 34 4 66 2 100" stroke="#fff" strokeOpacity=".3" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M150 96c-2 34-1 66 2 100" stroke="#fff" strokeOpacity=".22" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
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
          <ArrowRight size={13} strokeWidth={2.1} />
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
