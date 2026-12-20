import {
  Mail,
  Github,
  Linkedin,
  MapPin,
  ExternalLink,
} from "lucide-react";

import { profile } from "../data/profile";

export default function Contact() {
  return (
    <div className="container">
      <section className="page-heading">
        <p className="eyebrow">Let's Connect</p>

        <h1>Get In Touch</h1>

        <p>
          I'm interested in software development opportunities,
          technical collaborations, and conversations about
          technology and user-centered design.
        </p>
      </section>

      <section className="contact-grid">
        <article className="card contact-card">
          <Mail
            className="feature-icon"
            size={32}
            aria-hidden="true"
          />

          <h2>Email</h2>

          <p>
            Reach out directly to discuss opportunities
            or potential collaborations.
          </p>

          <a
            href={`mailto:${profile.social.email}`}
            className="contact-link"
          >
            {profile.social.email}
          </a>
        </article>

        <article className="card contact-card">
          <Github
            className="feature-icon"
            size={32}
            aria-hidden="true"
          />

          <h2>GitHub</h2>

          <p>
            Explore my repositories, development projects,
            and open-source contributions.
          </p>

          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            View GitHub Profile
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </article>

        <article className="card contact-card">
          <Linkedin
            className="feature-icon"
            size={32}
            aria-hidden="true"
          />

          <h2>LinkedIn</h2>

          <p>
            Connect with me professionally and learn
            more about my background.
          </p>

          <a
            href={profile.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            Connect on LinkedIn
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </article>

        <article className="card contact-card">
          <MapPin
            className="feature-icon"
            size={32}
            aria-hidden="true"
          />

          <h2>Location</h2>

          <p>{profile.location}</p>
        </article>
      </section>
    </div>
  );
}