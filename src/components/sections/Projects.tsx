"use client";

import { additionalProjects, projects } from "@/lib/constants";

const PLANET_NAMES = ["Earth", "Mars", "Jupiter", "Saturn", "Outer Orbit"];

export function ProjectsHeader() {
  return (
    <div className="work-head">
      <p className="ed-kicker ed-kicker-light">03 / Projects</p>
      <h2 className="ed-display">Top highlighted projects</h2>
      <p className="work-lead">
        Scroll through the system. Each body is a project I engineered.
      </p>
    </div>
  );
}

export function ProjectDetail({ index }: { index: number }) {
  const project = projects[index];
  if (!project) return null;

  return (
    <div className="case-slot">
      <article className="case-panel">
        <p className="ed-kicker">
          {PLANET_NAMES[index]} — Project {String(index + 1).padStart(2, "0")}
        </p>
        <h3>{project.title}</h3>
        <p className="case-summary">{project.description}</p>
        {project.built && <p className="case-point">{project.built}</p>}
        {project.highlights && (
          <ul className="case-highlights" aria-label={`${project.title} highlights`}>
            {project.highlights.map(({ label, detail }) => (
              <li key={label}>
                <strong>{label}</strong>
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        )}

        <ul className="case-tech">
          {project.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="case-links">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              Github repo link
            </a>
          )}
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              Live Demo
            </a>
          )}
        </div>
      </article>
    </div>
  );
}

export function MoreProjects() {
  return (
    <section className="more-projects" aria-labelledby="more-projects-heading">
      <div className="more-projects-head">
        <h2 id="more-projects-heading" className="ed-display">
          More projects
        </h2>
        <p className="more-projects-lead">
          {additionalProjects.length} more builds from a portfolio of 15+ projects.
        </p>
      </div>

      <div className="more-projects-grid">
        {additionalProjects.map((project) => (
          <article className="more-project-card" key={project.id}>
            <h3>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                {project.title}
              </a>
            </h3>
            <p>{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
