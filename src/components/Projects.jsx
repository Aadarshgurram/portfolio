import { FaGithub } from "react-icons/fa";
import { personal, projects } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";

function openUrl(url) {
  window.open(url, "_blank", "noopener,noreferrer");
}

function ProjectCard({ project, index }) {
  // live project -> repo -> GitHub profile
  const target = project.liveUrl || project.githubUrl || personal.socials.github;
  const label = project.liveUrl ? "Open live project" : "View on GitHub";

  const onKey = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openUrl(target);
    }
  };

  return (
    <TiltCard
      className="card project-card"
      max={4}
      role="link"
      tabIndex={0}
      aria-label={`${project.title} – ${label}`}
      onClick={() => openUrl(target)}
      onKeyDown={onKey}
    >
      <div className="project-top">
        <span className="project-no">{String(index + 1).padStart(2, "0")}</span>
        <span className="project-cat">{project.category}</span>
      </div>

      <h3>{project.title}</h3>
      <p className="project-desc">{project.description}</p>
      <p className="project-tech">{project.tech.join(" · ")}</p>

      <div className="project-footer">
        <span className="project-link">{label} ↗</span>
        {project.liveUrl && project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn small"
            aria-label={`${project.title} source code`}
            onClick={(e) => e.stopPropagation()}
          >
            <FaGithub />
          </a>
        )}
      </div>
    </TiltCard>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading number="03" title="Projects" />

        <div className="grid grid-3">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.08}>
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
