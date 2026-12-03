import { certifications, education, experience, personal, projects } from "../data/portfolio";
import CountUp from "./CountUp";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  // These numbers are counted from the lists in src/data/portfolio.js
  const stats = [
    { label: "Projects completed", value: projects.length },
    { label: "Internships (experience)", value: experience.length },
    { label: "Certifications", value: certifications.length },
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading number="01" title="About" />

        <div className="about-grid">
          <Reveal className="about-text-col">
            {personal.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="card facts">
              <div>
                <dt>Based in</dt>
                <dd>{personal.location}</dd>
              </div>
              <div>
                <dt>Studying</dt>
                <dd>{education.degree}</dd>
              </div>
              <div>
                <dt>College</dt>
                <dd>
                  {education.school} ({education.period})
                </dd>
              </div>
              <div>
                <dt>Score</dt>
                <dd>{education.score}</dd>
              </div>
              <div>
                <dt>Looking for</dt>
                <dd>{personal.lookingFor}</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <div className="stats-grid">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="card stat">
                <strong>
                  <CountUp to={s.value} />
                </strong>
                <span>{s.label}</span>
              </div>
            </Reveal>
          ))}
        </div>

        <h3 className="sub-title">Experience</h3>

        <div className="grid grid-3">
          {experience.map((job, i) => (
            <Reveal key={job.id} delay={i * 0.08}>
              <article className="card exp-card">
                <span className="exp-period">{job.period}</span>
                <h4>{job.role}</h4>
                <p className="exp-company">{job.company}</p>
                <ul>
                  {job.points.map((pt, idx) => (
                    <li key={idx}>{pt}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
