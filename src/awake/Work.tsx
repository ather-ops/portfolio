import { Kicker, Reveal } from "./ui";
import { caseStudies, featuredCases, otherCases } from "./projectData";
import { FanCard } from "./bento";

const TOTAL = String(caseStudies.length).padStart(2, "0");

/* The fan: five cards across one cropped bench, the way the reference lands
   them — a run of saturated blocks whose emblems sit on a shared plinth line.
   Two more long rows below keep every case study reachable. */
export default function Work() {
  const top = featuredCases; // three flagship systems
  const next = otherCases.slice(0, 4);
  const tail = otherCases.slice(4);

  return (
    <section id="work" className="aw-section aw-work">
      <div className="aw-container">
        <Reveal>
          <div className="aw-section-head aw-fan-head">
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
            <div className="aw-fan-actions">
              <a href="#all-cases" className="aw-fan-btn aw-fan-btn--dark">
                See all cases
              </a>
              <a href="#/work/paypal-copilot" className="aw-fan-btn aw-fan-btn--light">
                Read the flagship
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="aw-fan aw-fan--hero">
            {top.map((project, i) => (
              <FanCard key={project.slug} project={project} total={TOTAL} index={i} />
            ))}
            {next.slice(0, 2).map((project, i) => (
              <FanCard key={project.slug} project={project} total={TOTAL} index={i + 3} />
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div id="all-cases" className="aw-fan-sub-head">
            <div>
              <Kicker>All case studies</Kicker>
              <h3 className="aw-fan-sub-title">
                {caseStudies.length} in total, <em className="aw-italic">all documented.</em>
              </h3>
            </div>
            <p className="aw-fan-sub-count">{caseStudies.length} projects · every one documented</p>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <div className="aw-fan aw-fan--row">
            {next.slice(2).map((project, i) => (
              <FanCard key={project.slug} project={project} total={TOTAL} index={i + 5} />
            ))}
            {tail.slice(0, 2).map((project, i) => (
              <FanCard key={project.slug} project={project} total={TOTAL} index={i + 7} />
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="aw-fan aw-fan--row">
            {tail.slice(2).map((project, i) => (
              <FanCard key={project.slug} project={project} total={TOTAL} index={i + 9} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
