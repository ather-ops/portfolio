import { Kicker, Reveal } from "./ui";
import { caseStudies } from "./projectData";
import { WorkCard } from "./bento";

const TOTAL = String(caseStudies.length).padStart(2, "0");

/* The reference's six-up board, extended: every case study is a card in one
   steady three-column grid. Number, title, three lines, a black arrow — and a
   gradient still life bleeding off the right edge. */
export default function Work() {
  return (
    <section id="work" className="aw-section aw-work">
      <div className="aw-container">
        <Reveal>
          <div className="aw-work-head">
            <div>
              <Kicker>Selected work · {caseStudies.length} case studies</Kicker>
              <h2 className="aw-h2 aw-work-title">
                Big systems.
                <br />
                <em className="aw-italic">No handwaving.</em>
              </h2>
            </div>
            <p className="aw-work-note">
              Fifteen builds, each with its own write-up: the problem, the build, what shipped and
              what comes next.
            </p>
          </div>
        </Reveal>

        <div className="aw-work-grid">
          {caseStudies.map((project, i) => (
            <Reveal key={project.slug} delay={Math.min(i * 0.03, 0.2)}>
              <WorkCard project={project} total={TOTAL} index={i} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="aw-stack-line">Python · FAISS · FastAPI · Groq · Streamlit · Vercel</p>
        </Reveal>
      </div>
    </section>
  );
}
