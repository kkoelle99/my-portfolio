import { describe, expect, it } from "vitest";

import {
  journalEntries,
  getJournalEntry,
  getJournalEntries,
  formatJournalDate,
} from "../data/journal";

describe("Journal data", () => {
  it("contains at least one journal entry", () => {
    expect(journalEntries.length).toBeGreaterThan(0);
  });

  it("retrieves an existing journal entry", () => {
    const entry = getJournalEntry(
      "building-my-capstone-foundation"
    );

    expect(entry).toBeDefined();

    expect(entry?.author).toBe("Kaleb Koelle");
  });

  it("returns undefined for an unknown entry", () => {
    expect(
      getJournalEntry("unknown-journal-entry")
    ).toBeUndefined();
  });

  it("returns entries in reverse chronological order", () => {
    const entries = getJournalEntries();

    const dates = entries.map(
      (entry) => entry.publishedAt
    );

    expect(dates).toEqual(
      [...dates].sort((a, b) => b.localeCompare(a))
    );
  });

  it("returns a new array when retrieving entries", () => {
    expect(getJournalEntries()).not.toBe(
      journalEntries
    );
  });

  it("contains unique journal slugs", () => {
    const slugs = journalEntries.map(
      (entry) => entry.slug
    );

    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("formats the publication date correctly", () => {
    expect(
      formatJournalDate("2026-12-19")
    ).toBe("December 19, 2026");
  });

  it("formats the beginning of a year correctly", () => {
    expect(
      formatJournalDate("2027-01-01")
    ).toBe("January 1, 2027");
  });

  it("includes required article metadata", () => {
    for (const entry of journalEntries) {
      expect(entry.title.trim()).not.toBe("");
      expect(entry.author.trim()).not.toBe("");
      expect(entry.summary.trim()).not.toBe("");
      expect(entry.category.trim()).not.toBe("");
      expect(entry.readingTime).toBeGreaterThan(0);
      expect(entry.sections.length).toBeGreaterThan(0);
    }
  });

  it("includes all three milestone screenshots", () => {
    const entry = getJournalEntry(
      "building-my-capstone-foundation"
    );

    const images =
      entry?.sections.flatMap(
        (section) => section.images ?? []
      ) ?? [];

    expect(images).toHaveLength(3);

    expect(images.map((image) => image.src)).toEqual([
      "images/journal/december-2026-replay-processing.png",
      "images/journal/december-2026-backend-tests.png",
      "images/journal/december-2026-frontend-tests.png",
    ]);
  });

  it("provides accessible image descriptions", () => {
    for (const entry of journalEntries) {
      for (const section of entry.sections) {
        for (const image of section.images ?? []) {
          expect(image.alt.trim()).not.toBe("");
          expect(image.caption.trim()).not.toBe("");
        }
      }
    }
  });

  it("provides content for every journal section", () => {
    for (const entry of journalEntries) {
      for (const section of entry.sections) {
        expect(section.heading.trim()).not.toBe("");
        expect(section.paragraphs.length).toBeGreaterThan(0);

        for (const paragraph of section.paragraphs) {
          expect(paragraph.trim()).not.toBe("");
        }
      }
    }
  });
});