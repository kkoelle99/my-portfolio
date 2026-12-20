import {
  ArrowRight,
  BookOpen,
  Code2,
  GraduationCap,
  Layers,
} from "lucide-react";

import { Link } from "react-router-dom";
import { profile } from "../data/profile";
import { capstone } from "../data/capstone";
import { getJournalEntries } from "../data/journal";
import JournalCard from "../components/JournalCard";

export default function Home() {
  const latestEntry = getJournalEntries()[0];

  return (
    <div className="container">
      <section className="home-hero">
        <div className="hero-content">
          <p className="eyebrow">
            Software Developer & Graduate Student
          </p>

          <h1>
            Hi, I'm{" "}
            <span className="highlight">
              {profile.name}
            </span>
          </h1>

          <h2>{profile.subtitle}</h2>

          <p className="hero-description">
            {profile.introduction}
          </p>

          <p>{profile.currentFocus}</p>

          <div className="button-group">
            <Link
              to="/projects"
              className="button button-primary"
            >
              View My Work
              <ArrowRight size={18} aria-hidden="true" />
            </Link>

            <Link
              to="/contact"
              className="button button-secondary"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">What I Do</p>
          <h2>Turning Ideas Into Solutions</h2>
        </div>

        <div className="card-grid">
          <article className="card">
            <Code2
              size={32}
              className="feature-icon"
              aria-hidden="true"
            />

            <h3>Software Development</h3>

            <p>
              Building responsive applications, reliable
              backend services, and maintainable software
              using modern development technologies.
            </p>

            <Link to="/skills">
              Explore My Skills
            </Link>
          </article>

          <article className="card">
            <GraduationCap
              size={32}
              className="feature-icon"
              aria-hidden="true"
            />

            <h3>Graduate Research</h3>

            <p>
              Exploring human-computer interaction,
              accessibility, data analytics, and
              user-centered software design.
            </p>

            <Link to="/capstone">
              Explore My Research
            </Link>
          </article>

          <article className="card">
            <Layers
              size={32}
              className="feature-icon"
              aria-hidden="true"
            />

            <h3>Technical Problem-Solving</h3>

            <p>
              Combining technical knowledge, leadership,
              and structured development practices to
              solve meaningful problems.
            </p>

            <Link to="/about">
              Learn More About Me
            </Link>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">Featured Work</p>
          <h2>My Master's Capstone</h2>
        </div>

        <article className="card featured-capstone">
          <div className="badge-group">
            <span className="badge">
              Graduate Research
            </span>

            <span className="badge version-badge">
              {capstone.version}
            </span>

            <span className="badge">
              {capstone.status}
            </span>
          </div>

          <h3>{capstone.name}</h3>

          <p>{capstone.description}</p>

          <div className="home-stat-grid">
            <div>
              <strong>
                {(
                  capstone.progress.backendTests +
                  capstone.progress.frontendTests
                ).toLocaleString("en-US")}
              </strong>

              <span>Passing Tests</span>
            </div>

            <div>
              <strong>
                {capstone.progress.primaryStatistics}
              </strong>

              <span>Gameplay Statistics</span>
            </div>

            <div>
              <strong>
                {capstone.progress.completedSprints}/
                {capstone.progress.totalSprints}
              </strong>

              <span>Completed Sprints</span>
            </div>
          </div>

          <Link
            to="/capstone"
            className="button button-primary"
          >
            Explore My Capstone
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </article>
      </section>

      {latestEntry && (
        <section className="section">
          <div className="section-heading">
            <p className="eyebrow">
              Latest Development Update
            </p>

            <h2>Development Journal</h2>

            <p>
              Follow my development process, technical
              achievements, and lessons learned.
            </p>
          </div>

          <JournalCard entry={latestEntry} />

          <div className="home-journal-action">
            <Link
              to="/journal"
              className="button button-secondary"
            >
              <BookOpen size={18} aria-hidden="true" />
              View All Journal Entries
            </Link>
          </div>
        </section>
      )}

      <section className="section">
        <div className="card home-contact">
          <h2>Let's Build Something Meaningful</h2>

          <p>
            I'm interested in software development
            opportunities, technical collaborations,
            and solving real-world problems.
          </p>

          <Link
            to="/contact"
            className="button button-primary"
          >
            Contact Me
          </Link>
        </div>
      </section>
    </div>
  );
}