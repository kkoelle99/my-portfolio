export interface JournalImage {
  src: string;
  alt: string;
  caption: string;
}

export interface JournalSection {
  heading: string;
  paragraphs: string[];
  images?: JournalImage[];
  bulletPoints?: string[];
}

export interface JournalEntry {
  slug: string;
  title: string;
  summary: string;
  author: string;
  publishedAt: string;
  category: string;
  readingTime: number;
  version?: string;
  tags: string[];
  sections: JournalSection[];
}