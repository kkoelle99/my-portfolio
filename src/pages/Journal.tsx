import { BookOpen } from "lucide-react";

import JournalCard from "../components/JournalCard";
import { getJournalEntries } from "../data/journal";

export default function Journal() {
  const entries = getJournalEntries();

  return (
    <div className="container">
      <section className="page-heading">
        <p className="eyebrow">
          Learning Through Development
        </p>

        <h1>Development Journal</h1>

        <p>
          Follow my journey through software development,
          graduate research, technical challenges, and
          continuous improvement.
        </p>
      </section>

      <section className="journal-introduction card">
        <BookOpen
          size={32}
          className="feature-icon"
          aria-hidden="true"
        />

        <h2>Documenting the Process</h2>

        <p>
          This journal provides a record of my development
          process, including project milestones, technical
          decisions, lessons learned, and reflections on
          what could be improved.
        </p>

        <p>
          My current focus is my Computer Science master's
          capstone, which explores human-computer interaction
          through a customizable Rocket League analytics
          dashboard.
        </p>
      </section>

      <section
        className="section"
        aria-labelledby="journal-entries-heading"
      >
        <div className="section-heading">
          <p className="eyebrow">Journal Archive</p>

          <h2 id="journal-entries-heading">
            Published Entries
          </h2>

          <p>
            {entries.length} published{" "}
            {entries.length === 1 ? "entry" : "entries"}
          </p>
        </div>

        <div className="journal-grid">
          {entries.map((entry) => (
            <JournalCard
              key={entry.slug}
              entry={entry}
            />
          ))}
        </div>
      </section>
    </div>
  );
}