import { Kicker, Reveal } from "./ui";
import { caseStudies, featuredCases, otherCases } from "./projectData";
import { WorkCard } from "./bento";

const TOTAL = String(caseStudies.length).padStart(2, "0");

/* Three flagship cards, then every remaining case study as a white card in
   a steady grid. Each opens its own write-up. */
export default function Work() {
  return (
    <section id="work" className="aw-section aw-work">
      <div className="aw-container">
        <Reveal>
          <div className="aw-section-head aw-work-head">
            <Kicker>Selected work</Kicker>
            <h2 className="aw-h2">
              Big systems.
              <br />
              <em className="aw-italic">No handwaving.</em>
            </h2>
            <p className="aw-lead">
              Fifteen case studies. Every card opens a write-up: the problem, the build, what
              shipped and what comes next.
            </p>
          </div>
        </Reveal>

        <div className="aw-work-featured">
          {featuredCases.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.06}>
              <WorkCard project={project} total={TOTAL} index={i} featured />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div id="all-cases" className="aw-work-sub-head">
            <div>
              <Kicker>All case studies</Kicker>
              <h3 className="aw-work-sub-title">
                {caseStudies.length} in total, <em className="aw-italic">all documented.</em>
              </h3>
            </div>
            <p className="aw-work-sub-count">{caseStudies.length} projects · every one documented</p>
          </div>
        </Reveal>

        <div className="aw-work-grid">
          {otherCases.map((project, i) => (
            <Reveal key={project.slug} delay={Math.min(i * 0.03, 0.18)}>
              <WorkCard project={project} total={TOTAL} index={i + 3} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
