import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Database,
  FlaskConical,
  GraduationCap,
  Layers,
  Target,
} from "lucide-react";

import { Link } from "react-router-dom";
import { capstone } from "../data/capstone";

export default function Capstone() {
  const { progress } = capstone;

  const taskPercentage = Math.round(
    (progress.completedTasks / progress.totalTasks) * 100
  );

  const sprintPercentage = Math.round(
    (progress.completedSprints / progress.totalSprints) * 100
  );

  const totalTests =
    progress.backendTests + progress.frontendTests;

  const technologyGroups = [
    {
      title: "Frontend",
      icon: Code2,
      items: capstone.technologies.frontend,
    },
    {
      title: "Backend",
      icon: Layers,
      items: capstone.technologies.backend,
    },
    {
      title: "Database & Infrastructure",
      icon: Database,
      items: capstone.technologies.database,
    },
    {
      title: "Testing & Quality Assurance",
      icon: FlaskConical,
      items: capstone.technologies.testing,
    },
  ];

  return (
    <div className="container capstone-page">
      <section className="page-heading">
        <p className="eyebrow">
          Graduate Research & Development
        </p>

        <div className="badge-group capstone-badges">
          <span className="badge">
            Master's Capstone
          </span>

          <span className="badge version-badge">
            {capstone.version}
          </span>

          <span className="badge">
            {capstone.status}
          </span>
        </div>

        <h1>{capstone.name}</h1>

        <p>{capstone.description}</p>

        <div className="button-group">
          <Link
            to="/journal"
            className="button button-primary"
          >
            <BookOpen size={18} aria-hidden="true" />
            Development Journal
          </Link>

          <a
            href="#capstone-progress"
            className="button button-secondary"
            onClick={(event) => {
              event.preventDefault();

              document
                .getElementById("capstone-progress")
                ?.scrollIntoView();
            }}
          >
            View Progress
          </a>
        </div>
      </section>

      <section
        id="capstone-progress"
        className="section capstone-progress"
      >
        <div className="section-heading">
          <p className="eyebrow">
            Development Status
          </p>

          <h2>Project Progress</h2>

          <p>
            Current progress through Milestone 2.
          </p>
        </div>

        <div className="capstone-stat-grid">
          <article className="card stat-card">
            <span className="stat-value">
              {totalTests.toLocaleString("en-US")}
            </span>

            <span className="stat-label">
              Passing Automated Tests
            </span>
          </article>

          <article className="card stat-card">
            <span className="stat-value">
              {progress.backendStatementCoverage}%
            </span>

            <span className="stat-label">
              Measured Backend Statement Coverage
            </span>
          </article>

          <article className="card stat-card">
            <span className="stat-value">
              {progress.primaryStatistics}
            </span>

            <span className="stat-label">
              Primary Gameplay Statistics
            </span>
          </article>

          <article className="card stat-card">
            <span className="stat-value">
              {progress.completedSprints}/
              {progress.totalSprints}
            </span>

            <span className="stat-label">
              Completed Sprints
            </span>
          </article>
        </div>

        <div className="capstone-progress-grid">
          <article className="card">
            <div className="progress-heading">
              <h3>Development Tasks</h3>

              <span>{taskPercentage}%</span>
            </div>

            <progress
              className="progress-bar"
              value={progress.completedTasks}
              max={progress.totalTasks}
              aria-label="Development task completion"
            />

            <p>
              {progress.completedTasks} of{" "}
              {progress.totalTasks} tasks completed
            </p>
          </article>

          <article className="card">
            <div className="progress-heading">
              <h3>Development Sprints</h3>

              <span>{sprintPercentage}%</span>
            </div>

            <progress
              className="progress-bar"
              value={progress.completedSprints}
              max={progress.totalSprints}
              aria-label="Development sprint completion"
            />

            <p>
              {progress.completedSprints} of{" "}
              {progress.totalSprints} sprints completed
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">
            Research Foundation
          </p>

          <h2>The Research</h2>
        </div>

        <div className="card-grid">
          <article className="card">
            <GraduationCap
              size={32}
              className="feature-icon"
              aria-hidden="true"
            />

            <h3>Academic Context</h3>

            <p>{capstone.academic.institution}</p>

            <p>{capstone.academic.program}</p>

            <p>
              Track: {capstone.academic.track}
            </p>

            <span className="badge version-badge">
              Proposal Passed
            </span>

            <p className="academic-date">
              {capstone.academic.proposalDate}
            </p>
          </article>

          <article className="card">
            <Target
              size={32}
              className="feature-icon"
              aria-hidden="true"
            />

            <h3>Research Objective</h3>

            <p>
              Explore how expert knowledge and
              customizable interface design can
              support the interpretation of
              Rocket League gameplay statistics.
            </p>

            <p>
              The project combines statistical
              analysis, software engineering,
              accessibility, and human-computer
              interaction.
            </p>
          </article>

          <article className="card">
            <FlaskConical
              size={32}
              className="feature-icon"
              aria-hidden="true"
            />

            <h3>Research Methodology</h3>

            <p>
              The planned evaluation will explore
              domain expert feedback and the usability
              of the dashboard.
            </p>

            <p>
              The final research methodology remains
              subject to advisor guidance and
              institutional approval.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">
            From Concept to Implementation
          </p>

          <h2>Development Process</h2>

          <p>
            An iterative development approach supported
            by sprint planning, documented requirements,
            automated testing, and milestone releases.
          </p>
        </div>

        <figure className="journal-figure">
          <img
            src={`${import.meta.env.BASE_URL}images/journal/december-2026-sprint-planning.webp`}
            alt="Capstone Trello board showing development sprint planning and task organization."
            loading="lazy"
          />

          <figcaption>
            Development planning and progress tracking
            through Trello.
          </figcaption>
        </figure>

        <figure className="journal-figure">
          <img
            src={`${import.meta.env.BASE_URL}images/journal/december-2026-replay-processing.png`}
            alt="Application interface showing successful Rocket League replay processing."
            loading="lazy"
          />

          <figcaption>
            Replay upload and processing functionality
            implemented during Milestone 2.
          </figcaption>
        </figure>
      </section>

      <section
  className="section"
  aria-labelledby="capstone-milestones-heading"
>
  <div className="section-heading">
    <p className="eyebrow">
      Development Releases
    </p>

    <h2 id="capstone-milestones-heading">
      Milestones
    </h2>
  </div>

        <div className="milestone-grid">
          {capstone.milestones.map((milestone) => (
            <article
              key={milestone.version}
              className="card milestone-card"
            >
              <div className="badge-group">
                <span className="badge">
                  {milestone.version}
                </span>

                <span
                  className={`badge ${
                    milestone.status === "Completed"
                      ? "version-badge"
                      : ""
                  }`}
                >
                  {milestone.status}
                </span>
              </div>

              <h3>{milestone.title}</h3>

              <p>{milestone.description}</p>

              <ul className="achievement-list">
                {milestone.achievements.map(
                  (achievement) => (
                    <li key={achievement}>
                      <CheckCircle2
                        size={18}
                        aria-hidden="true"
                      />

                      <span>{achievement}</span>
                    </li>
                  )
                )}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">
            Application Architecture
          </p>

          <h2>Technology Stack</h2>
        </div>

        <div className="card-grid">
          {technologyGroups.map((group) => {
            const Icon = group.icon;

            return (
              <article
                key={group.title}
                className="card"
              >
                <Icon
                  size={32}
                  className="feature-icon"
                  aria-hidden="true"
                />

                <h3>{group.title}</h3>

                <div className="badge-group">
                  {group.items.map((item) => (
                    <span key={item} className="badge">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">
            Software Reliability
          </p>

          <h2>Testing & Validation</h2>

          <p>
            Automated testing supports reliable
            application behavior and regression
            validation throughout development.
          </p>
        </div>

        <div className="capstone-progress-grid">
          <article className="card">
            <h3>Backend Testing</h3>

            <span className="stat-value">
              {progress.backendTests.toLocaleString("en-US")}
            </span>

            <p>Passing backend tests</p>

            <p>
              {progress.backendStatementCoverage}%
              statement coverage and{" "}
              {progress.backendBranchCoverage}%
              branch coverage of measured Python
              application code.
            </p>
          </article>

          <article className="card">
            <h3>Frontend Testing</h3>

            <span className="stat-value">
              {progress.frontendTests}
            </span>

            <p>Passing frontend tests</p>

            <p>
              Automated component and application
              behavior testing using Vitest and
              React Testing Library.
            </p>
          </article>
        </div>

        <figure className="journal-figure">
          <img
            src={`${import.meta.env.BASE_URL}images/journal/december-2026-backend-tests.png`}
            alt="Backend automated test results."
            loading="lazy"
          />

          <figcaption>
            Milestone 2 backend regression testing.
          </figcaption>
        </figure>

        <figure className="journal-figure">
          <img
            src={`${import.meta.env.BASE_URL}images/journal/december-2026-frontend-tests.png`}
            alt="Frontend automated test results."
            loading="lazy"
          />

          <figcaption>
            Milestone 2 frontend regression testing.
          </figcaption>
        </figure>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">
            Looking Ahead
          </p>

          <h2>Development Roadmap</h2>
        </div>

        <ol className="roadmap-list">
          {capstone.roadmap.map((item) => (
            <li
              key={item.sprint}
              className="card roadmap-item"
            >
              <span className="roadmap-number">
                {item.sprint}
              </span>

              <div className="roadmap-content">
                <h3>{item.title}</h3>

                <span
                  className={`badge ${
                    item.status === "Completed"
                      ? "version-badge"
                      : ""
                  }`}
                >
                  {item.status}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <div className="card">
          <h2>Follow My Development Journey</h2>

          <p>
            Explore detailed development updates,
            technical challenges, research activities,
            and reflections throughout my capstone.
          </p>

          <Link
            to="/journal"
            className="button button-primary"
          >
            Read My Development Journal

            <ArrowRight
              size={18}
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}