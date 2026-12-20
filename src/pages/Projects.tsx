import {
  ArrowRight,
  ExternalLink,
  Github,
  CheckCircle2,
} from "lucide-react";

import { Link } from "react-router-dom";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <div className="container">
      <section className="page-heading">
        <p className="eyebrow">Selected Work</p>

        <h1>Software Development Projects</h1>

        <p>
          A collection of academic, personal, and
          collaborative projects demonstrating my
          approach to software development, research,
          and technical problem-solving.
        </p>
      </section>

      <section
        className="projects-grid"
        aria-label="Software development projects"
      >
        {projects.map((project) => (
          <article
            key={project.id}
            className={`card project-card${
              project.featured
                ? " project-featured"
                : ""
            }`}
          >
            <div className="badge-group">
              <span className="badge">
                {project.category}
              </span>

              <span className="badge">
                {project.status}
              </span>

              {project.featured && (
                <span className="badge version-badge">
                  Featured Project
                </span>
              )}
            </div>

            <h2>{project.title}</h2>

            <p>{project.description}</p>

            <div className="project-detail">
              <h3>The Problem</h3>
              <p>{project.problem}</p>
            </div>

            <div className="project-detail">
              <h3>The Solution</h3>
              <p>{project.solution}</p>
            </div>

            <div className="project-detail">
              <h3>Key Contributions</h3>

              <ul className="achievement-list">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>
                    <CheckCircle2
                      size={18}
                      aria-hidden="true"
                    />

                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="project-detail">
              <h3>Technologies</h3>

              <div className="badge-group">
                {project.technologies.map(
                  (technology) => (
                    <span
                      key={technology}
                      className="badge"
                    >
                      {technology}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="button-group project-actions">
              {project.internalPath && (
                <Link
                  to={project.internalPath}
                  className="button button-primary"
                >
                  View Project
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                  />
                </Link>
              )}

              {project.repositoryUrl && (
                <a
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-secondary"
                >
                  <Github
                    size={18}
                    aria-hidden="true"
                  />
                  View Repository
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-secondary"
                >
                  Live Application
                  <ExternalLink
                    size={18}
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}