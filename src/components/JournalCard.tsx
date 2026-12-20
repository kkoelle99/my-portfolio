import {
  ArrowRight,
  CalendarDays,
  Clock,
} from "lucide-react";

import { Link } from "react-router-dom";
import type { JournalEntry } from "../types/journal";
import { formatJournalDate } from "../data/journal";

interface JournalCardProps {
  entry: JournalEntry;
}

export default function JournalCard({
  entry,
}: JournalCardProps) {
  return (
    <article className="card journal-card">
      <div className="journal-card-top">
        <span className="badge">
          {entry.category}
        </span>

        {entry.version && (
          <span className="badge version-badge">
            {entry.version}
          </span>
        )}
      </div>

      <h2>
        <Link to={`/journal/${entry.slug}`}>
          {entry.title}
        </Link>
      </h2>

      <p>{entry.summary}</p>

      <div className="journal-meta">
        <span>
          <CalendarDays
            size={16}
            aria-hidden="true"
          />

          <time dateTime={entry.publishedAt}>
            {formatJournalDate(entry.publishedAt)}
          </time>
        </span>

        <span>
          <Clock size={16} aria-hidden="true" />
          {entry.readingTime} min read
        </span>
      </div>

      <div className="badge-group">
        {entry.tags.map((tag) => (
          <span key={tag} className="badge">
            {tag}
          </span>
        ))}
      </div>

      <Link
        to={`/journal/${entry.slug}`}
        className="journal-read-link"
        aria-label={`Read article: ${entry.title}`}
      >
        Read Article
        <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </article>
  );
}