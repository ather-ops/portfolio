import { Kicker, Reveal } from "./ui";
import { caseStudies, featuredCases, otherCases } from "./projectData";
import { BentoTile } from "./bento";

const TOTAL = String(caseStudies.length).padStart(2, "0");

/* The board follows the reference's rhythm: three tiles across the top, two
   wide ones beneath, then a second board of six smaller tiles. Unequal cells,
   one pastel each, all inside a rounded white shell. */
export default function Work() {
  const [t1, t2, t3] = featuredCases;
  const [a, b, c, d, e, f] = otherCases.slice(0, 6);
  const remaining = otherCases.slice(6);

  return (
    <section id="work" className="aw-section aw-work">
      <div className="aw-container">
        <Reveal>
          <div className="aw-section-head">
            <Kicker>Selected work</Kicker>
            <h2 className="aw-h2">
              Systems shipped,
              <br />
              <em className="aw-italic">explained properly.</em>
            </h2>
            <p className="aw-lead">
              Fifteen case studies, five on the board. Every tile opens a write-up: the problem, the
              build, what shipped and what comes next.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="aw-bento">
            <div className="aw-bento-grid">
              {/* row 1 — three equal tiles across, as the reference layers them */}
              <div className="aw-bento--md" style={{ ["--bn-i" as string]: 0 }}>
                <BentoTile project={t1} total={TOTAL} size="md" />
              </div>
              <div className="aw-bento--md" style={{ ["--bn-i" as string]: 1 }}>
                <BentoTile project={t2} total={TOTAL} size="md" />
              </div>
              <div className="aw-bento--md" style={{ ["--bn-i" as string]: 2 }}>
                <BentoTile project={t3} total={TOTAL} size="md" />
              </div>

              {/* row 2 — two wide tiles, the reference's lower band */}
              <div className="aw-bento--lg" style={{ ["--bn-i" as string]: 3 }}>
                <BentoTile project={a} total={TOTAL} size="wide" />
              </div>
              <div className="aw-bento--lg" style={{ ["--bn-i" as string]: 4 }}>
                <BentoTile project={b} total={TOTAL} size="wide" />
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="aw-index-head">
            <div>
              <Kicker>All case studies</Kicker>
              <h3 className="aw-index-title">
                {caseStudies.length} in total, <em className="aw-italic">all documented.</em>
              </h3>
            </div>
            <p className="aw-index-count">{caseStudies.length} projects · every one documented</p>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <div className="aw-bento aw-bento--index">
            <div className="aw-bento-grid">
              {[c, d, e, f, ...remaining].map((project, i) => (
                <div key={project.slug} className="aw-bento--md" style={{ ["--bn-i" as string]: i }}>
                  <BentoTile project={project} total={TOTAL} size="md" />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
