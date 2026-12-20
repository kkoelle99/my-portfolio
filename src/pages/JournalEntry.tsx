import {
  ArrowLeft,
  CalendarDays,
  Clock,
  UserRound,
} from "lucide-react";

import { Link, useParams } from "react-router-dom";

import {
  formatJournalDate,
  getJournalEntry,
} from "../data/journal";

import NotFound from "./NotFound";

export default function JournalEntry() {
  const { slug } = useParams();

  const entry = slug
    ? getJournalEntry(slug)
    : undefined;

  if (!entry) {
    return <NotFound />;
  }

  return (
    <div className="content-container journal-page">
      <Link
        to="/journal"
        className="journal-back-link"
      >
        <ArrowLeft size={18} aria-hidden="true" />
        All Journal Entries
      </Link>

      <article className="journal-article">
        <header className="journal-article-header">
          <div className="badge-group">
            <span className="badge">
              {entry.category}
            </span>

            {entry.version && (
              <span className="badge version-badge">
                {entry.version}
              </span>
            )}
          </div>

          <h1>{entry.title}</h1>

          <p className="journal-summary">
            {entry.summary}
          </p>

          <div className="journal-meta">
            <span>
              <UserRound
                size={18}
                aria-hidden="true"
              />
              {entry.author}
            </span>

            <span>
              <CalendarDays
                size={18}
                aria-hidden="true"
              />

              <time dateTime={entry.publishedAt}>
                {formatJournalDate(entry.publishedAt)}
              </time>
            </span>

            <span>
              <Clock size={18} aria-hidden="true" />
              {entry.readingTime} min read
            </span>
          </div>
        </header>

        <div className="journal-article-content">
          {entry.sections.map((section) => (
            <section
              key={section.heading}
              className="journal-section"
            >
              <h2>{section.heading}</h2>

              {section.paragraphs.map(
                (paragraph, index) => (
                  <p key={index}>
                    {paragraph}
                  </p>
                )
              )}

              {section.bulletPoints && (
                <ul className="journal-list">
                  {section.bulletPoints.map(
                    (point) => (
                      <li key={point}>
                        {point}
                      </li>
                    )
                  )}
                </ul>
              )}

              {section.images?.map((image) => (
                <figure
                  key={image.src}
                  className="journal-figure"
                >
                  <img
                    src={`${import.meta.env.BASE_URL}${image.src}`}
                    alt={image.alt}
                    loading="lazy"
                  />

                  <figcaption>
                    {image.caption}
                  </figcaption>
                </figure>
              ))}
            </section>
          ))}
        </div>

        <footer className="journal-article-footer">
          <h2>Technologies & Topics</h2>

          <div className="badge-group">
            {entry.tags.map((tag) => (
              <span key={tag} className="badge">
                {tag}
              </span>
            ))}
          </div>
        </footer>
      </article>

      <div className="journal-bottom-navigation">
        <Link
          to="/journal"
          className="button button-secondary"
        >
          <ArrowLeft
            size={18}
            aria-hidden="true"
          />
          Back to Journal
        </Link>

        <Link
          to="/capstone"
          className="button button-primary"
        >
          Explore My Capstone
        </Link>
      </div>
    </div>
  );
}