import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-copy">
          <p>
            &copy; {new Date().getFullYear()} Kaleb Koelle.
            All rights reserved.
          </p>

          <p className="muted">
            Built with React, TypeScript, and Vite.
          </p>
        </div>

        <div className="footer-socials">
          <a
            href="https://github.com/kkoelle99"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="GitHub profile"
          >
            <Github size={20} aria-hidden="true" />
          </a>

          <a
            href="https://www.linkedin.com/in/kaleb-koelle-86719a1ba/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="LinkedIn profile"
          >
            <Linkedin size={20} aria-hidden="true" />
          </a>

          <a
            href="mailto:kkoelle99@gmail.com"
            className="social-link"
            aria-label="Send me an email"
          >
            <Mail size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}