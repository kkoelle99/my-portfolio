import { GraduationCap, Code2, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { profile } from "../data/profile";

export default function About() {
  return (
    <div className="container">
      <section className="page-heading">
        <p className="eyebrow">Get to know me</p>
        <h1>About Me</h1>
        <p>
          Software developer, computer science graduate student,
          and lifelong problem-solver.
        </p>
      </section>

      <section className="about-introduction">
        <div className="card">
          <h2>My Journey</h2>

          <p>{profile.biography}</p>

          <p>
            After completing my bachelor's degree in Computer
            Science with a focus on Web Development, I continued
            my education to expand my understanding of software
            engineering, data analytics, and user-centered design.
          </p>

          <p>{profile.currentFocus}</p>

          <p>
            My goal is to develop software that is not only
            technically reliable but also intuitive, accessible,
            and meaningful to the people using it.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">Academic Background</p>
          <h2>Education</h2>
        </div>

        <div className="card-grid">
          {profile.education.map((education) => (
            <article
              key={education.degree}
              className="card education-card"
            >
              <GraduationCap
                className="feature-icon"
                size={32}
                aria-hidden="true"
              />

              <h3>{education.degree}</h3>

              <p>{education.institution}</p>

              <p>Focus: {education.focus}</p>

              <span className="badge">
                {education.status}
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">My Approach</p>
          <h2>How I Work</h2>
        </div>

        <div className="card-grid">
          <article className="card">
            <Code2
              className="feature-icon"
              size={32}
              aria-hidden="true"
            />

            <h3>Engineering with Purpose</h3>

            <p>
              I prioritize maintainable architecture, reliable
              application behavior, organized development
              workflows, and meaningful testing.
            </p>
          </article>

          <article className="card">
            <Users
              className="feature-icon"
              size={32}
              aria-hidden="true"
            />

            <h3>User-Centered Development</h3>

            <p>
              I believe successful software begins with
              understanding the people who will use it.
              Accessibility, usability, and feedback guide
              my design decisions.
            </p>
          </article>

          <article className="card">
            <GraduationCap
              className="feature-icon"
              size={32}
              aria-hidden="true"
            />

            <h3>Continuous Learning</h3>

            <p>
              I continuously explore new technologies,
              development practices, and research methods
              to improve the quality of my work.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>Professional Interests</h2>
        </div>

        <div className="badge-group">
          {profile.interests.map((interest) => (
            <span key={interest} className="badge">
              {interest}
            </span>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="card">
          <h2>Explore My Work</h2>

          <p>
            Learn more about my software development projects,
            graduate research, and ongoing development journey.
          </p>

          <div className="button-group">
            <Link
              to="/projects"
              className="button button-primary"
            >
              View Projects
            </Link>

            <Link
              to="/journal"
              className="button button-secondary"
            >
              Development Journal
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}