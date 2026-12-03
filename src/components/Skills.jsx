import { skills } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <SectionHeading number="02" title="Skills" />

        <div className="grid grid-3">
          {skills.map((group, i) => (
            <Reveal key={group.id} delay={(i % 3) * 0.08}>
              <div className="card skill-card">
                <h3>{group.title}</h3>
                <div className="chip-row">
                  {group.items.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
