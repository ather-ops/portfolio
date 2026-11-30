import { ArrowUpRight } from "lucide-react";
import { Kicker, Reveal, StarMark } from "./ui";
import { profile } from "../data";
import { caseStudies } from "./projectData";

/* ── Profile bento ────────────────────────────────────────────────────────
   After the reference: one warm shell holding a four-column grid of white
   cards. Each card opens with a small grey chip label; the copy sits low in
   the card, leaving air at the top. One dark contact card anchors the
   bottom-right corner. */

const tools = [
  { name: "FAISS", href: "https://github.com/ather-ops/Xpect-AI" },
  { name: "Groq", href: "https://groq.com" },
  { name: "FastAPI", href: "https://fastapi.tiangolo.com" },
  { name: "Streamlit", href: "https://streamlit.io" },
  { name: "scikit-learn", href: "https://scikit-learn.org" },
  { name: "NumPy", href: "https://numpy.org" },
];

const elsewhere = [
  { label: "GitHub", href: profile.github, kind: "github" as const },
  { label: "LinkedIn", href: profile.linkedin, kind: "linkedin" as const },
  { label: "X", href: profile.twitter, kind: "x" as const },
  { label: "LeetCode", href: profile.leetcode, kind: "code" as const },
];

function Icon({ kind }: { kind: "code" | "github" | "linkedin" | "x" }) {
  if (kind === "github")
    return (
      <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
      </svg>
    );
  if (kind === "linkedin")
    return (
      <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05a4.2 4.2 0 0 1 3.75-2c4 0 4.4 2.5 4.4 5.8V21h-4v-5.6c0-1.35-.02-3.1-1.9-3.1-1.9 0-2.2 1.47-2.2 3V21h-4V9Z" />
      </svg>
    );
  if (kind === "x")
    return (
      <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
        <path d="M17.5 3h3.1l-6.8 7.8L21.9 21h-6.3l-4.9-6.4L5 21H1.9l7.3-8.3L1.7 3h6.4l4.4 5.8L17.5 3Zm-1.1 16.1h1.7L7.4 4.8H5.6l10.8 14.3Z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m8.5 17 -5-5 5-5" />
      <path d="m15.5 7 5 5-5 5" />
    </svg>
  );
}

const previewCases = caseStudies.slice(0, 3);

export default function About() {
  return (
    <section id="about" className="aw-about">
      <div className="aw-container">
        <Reveal>
          <div className="aw-profile">
            {/* identity — the large card, top-left */}
            <article className="aw-pc aw-pc--identity">
              <div className="aw-pc-id">
                <span className="aw-pc-avatar">
                  <img
                    src={profile.photo}
                    alt=""
                    loading="lazy"
                    onError={(event) => {
                      // GitHub avatars can be blocked offline; fall back to initials
                      event.currentTarget.style.display = "none";
                    }}
                  />
                  <span className="aw-pc-monogram" aria-hidden="true">
                    AP
                  </span>
                </span>
                <div>
                  <p className="aw-pc-name">{profile.name}</p>
                  <p className="aw-pc-role">ML / AI Engineer · Founder</p>
                </div>
              </div>

              <p className="aw-pc-lead">
                I build production RAG and multi-agent systems — from the retrieval layer and the
                tool loop through to the interface, the tests and the deploy.
              </p>

              <span className="aw-pc-status">
                <span className="aw-pc-dot" />
                Available for AI/ML roles
              </span>
            </article>

            {/* experience + based in */}
            <article className="aw-pc">
              <span className="aw-pc-chip">Experience</span>
              <div className="aw-pc-bottom">
                <strong className="aw-pc-big">1 yr</strong>
                <p className="aw-pc-sub">Shipping deployed AI systems</p>
              </div>
            </article>

            <article className="aw-pc">
              <span className="aw-pc-chip">Based in</span>
              <div className="aw-pc-bottom">
                <strong className="aw-pc-big">Srinagar</strong>
                <p className="aw-pc-sub">India · remote-first</p>
              </div>
            </article>

            {/* selected works — wide preview strip */}
            <article className="aw-pc aw-pc--works">
              <span className="aw-pc-chip">Work</span>
              <div className="aw-pc-strip" aria-hidden="true">
                {previewCases.map((project) => (
                  <div key={project.slug} className={`aw-pc-shot aw-pc-shot--${project.tint}`}>
                    <span className="aw-pc-shot-bar">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="aw-pc-shot-title">
                      {project.index} · {project.name}
                    </span>
                    <span className="aw-pc-shot-metrics">
                      {project.metrics.slice(0, 2).map((m) => (
                        <span key={m.label}>
                          <strong>{m.value}</strong>
                          <em>{m.label}</em>
                        </span>
                      ))}
                    </span>
                  </div>
                ))}
              </div>
              <div className="aw-pc-bottom">
                <strong className="aw-pc-mid">Selected works</strong>
                <p className="aw-pc-sub">{caseStudies.length} case studies, every one documented</p>
              </div>
            </article>

            {/* what I work with */}
            <article className="aw-pc">
              <span className="aw-pc-chip">Tools</span>
              <div className="aw-pc-tools">
                {tools.map((tool) => (
                  <span key={tool.name}>{tool.name}</span>
                ))}
              </div>
              <div className="aw-pc-bottom">
                <strong className="aw-pc-mid">What I work with</strong>
                <p className="aw-pc-sub">Retrieval, agents and the deploy path between them.</p>
              </div>
            </article>

            {/* elsewhere */}
            <article className="aw-pc">
              <span className="aw-pc-chip">Elsewhere</span>
              <div className="aw-pc-socials">
                {elsewhere.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={link.label}
                    className="aw-pc-social"
                  >
                    <Icon kind={link.kind} />
                  </a>
                ))}
              </div>
              <div className="aw-pc-bottom">
                <strong className="aw-pc-mid">Find me here</strong>
                <p className="aw-pc-sub">Code, commits and the occasional write-up.</p>
              </div>
            </article>

            {/* the story */}
            <article className="aw-pc">
              <span className="aw-pc-chip">About</span>
              <div className="aw-pc-bottom">
                <strong className="aw-pc-mid">The story so far</strong>
                <p className="aw-pc-sub">
                  Self-taught, building in public — a BCA at LPU and fifteen shipped write-ups
                  behind it.
                </p>
                <a className="aw-pc-link" href={profile.resume} target="_blank" rel="noreferrer">
                  Read the résumé
                  <ArrowUpRight size={11} strokeWidth={2.2} />
                </a>
              </div>
            </article>

            {/* contact — the dark anchor tile */}
            <a className="aw-pc aw-pc--contact" href="mailto:peerather07@gmail.com">
              <span className="aw-pc-contact-glow" aria-hidden="true" />
              <span className="aw-pc-chip aw-pc-chip--glass">Contact</span>
              <span className="aw-pc-contact-body">
                <span className="aw-pc-contact-title">
                  Let&apos;s work <em className="aw-italic">together</em>
                </span>
                <span className="aw-pc-contact-go">
                  <ArrowUpRight size={13} strokeWidth={2.2} />
                </span>
              </span>
            </a>
          </div>
        </Reveal>

        <Reveal>
          <div className="aw-profile-foot">
            <span>
              <StarMark size={10} /> {profile.company}
            </span>
            <span>{profile.availability}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
