import type { JournalEntry } from "../types/journal";

export const journalEntries: JournalEntry[] = [
  {
    slug: "building-my-capstone-foundation",

    title:
      "From Replay Files to Meaningful Statistics: Building My Capstone Foundation",

    summary:
      "My first month of capstone development, establishing the application architecture, implementing replay processing, developing a statistical analysis engine, and preparing for the next phase of user-centered dashboard design.",

    author: "Kaleb Koelle",
    publishedAt: "2026-12-19",
    category: "Capstone Development",
    readingTime: 5,
    version: "v0.2.0",

    tags: [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Rocket League",
      "HCI",
      "Software Testing",
    ],

    sections: [
      {
        heading: "Introduction: My Development Journey",

        paragraphs: [
          "My name is Kaleb Koelle, and I am currently pursuing my master's degree in Computer Science at Full Sail University. Before transitioning into software development, I worked in retail management, where I developed leadership, communication, and problem-solving skills that continue to influence how I approach technology today.",

          "After completing my bachelor's degree in Computer Science with a focus on Web Development, I decided to continue my education to strengthen my technical abilities and explore human-computer interaction. My professional goal is to develop reliable, accessible, and user-centered software that solves meaningful problems.",

          "This journal will document my capstone development journey, including technical achievements, challenges, design decisions, research activities, and opportunities for improvement.",
        ],
      },

      {
        heading: "The Problem I Want to Solve",

        paragraphs: [
          "My capstone focuses on developing and evaluating an expert-informed, customizable Rocket League analytics dashboard. Existing analytics platforms provide valuable gameplay statistics, but the amount and presentation of information can make it difficult for users to identify and interpret meaningful performance indicators.",

          "My goal is to explore how expert knowledge, customization, and user-centered interface design can support the interpretation of gameplay statistics. The project combines software development, statistical analysis, and human-computer interaction.",
        ],
      },

      {
        heading: "Planning and Establishing the Foundation",

        paragraphs: [
          "During the first development sprint, I established the project's architecture, repository structure, development environment, database models, and initial replay parsing capabilities.",

          "The frontend uses React, TypeScript, and Vite, while the backend uses Python and FastAPI. PostgreSQL provides structured data storage, and Docker supports a consistent local database environment.",

          "I organized development into six planned sprints using Trello. Individual tasks, acceptance criteria, testing requirements, and development milestones help maintain a structured and traceable workflow.",
        ],
      },

      {
        heading: "Implementing Replay Upload and Processing",

        paragraphs: [
          "The second development sprint focused on transforming uploaded Rocket League replay files into structured application data. I implemented file validation, duplicate detection, replay storage, automatic processing, and database persistence.",

          "The frontend communicates with the backend through REST API endpoints and displays processing progress to the user. The application can identify completed and failed processing jobs while providing appropriate feedback.",

          "This implementation establishes the foundation for future dashboard functionality by ensuring that uploaded replay files can be processed and retrieved reliably.",
        ],

        images: [
          {
            src: "images/journal/december-2026-replay-processing.png",
            alt: "Rocket League analytics application displaying a successfully processed replay.",
            caption:
              "Figure 1. Successful replay upload and processing during Milestone 2.",
          },
        ],
      },

      {
        heading: "Developing the Statistical Analysis Engine",

        paragraphs: [
          "One of the most significant achievements this month was implementing the statistical analysis engine. The system currently supports 44 primary gameplay statistics and seven supporting measurements across traditional, boost, movement, and positioning categories.",

          "Developing these statistics required reviewing the replay parser's implementation and understanding how measurements were calculated. I also implemented validation to distinguish unavailable measurements from legitimate zero values.",

          "The resulting statistics are stored in PostgreSQL and retrieved through a dedicated API endpoint, preparing the application for future visualizations and customizable dashboard components.",
        ],
      },

      {
        heading: "Technical Challenges and Solutions",

        paragraphs: [
          "Several challenges emerged throughout development. Matching player identities across different replay data structures required careful normalization and validation to prevent statistics from being associated with the wrong player.",

          "I also encountered a Windows compatibility issue involving a native database dependency. Rather than disabling operating system security protections, I resolved the issue by using a compatible pure-Python installation.",

          "Another challenge involved interpreting advanced gameplay measurements correctly. Reviewing the underlying parser implementation helped me better understand measurement definitions, calculation methods, and limitations before exposing the results through the application.",
        ],
      },

      {
        heading: "Development Achievements",

        paragraphs: [
          "By December 18, 2026, I completed the first two planned development sprints and published the second capstone milestone, version 0.2.0.",

          "Automated testing became a major part of my development process. The test suite expanded substantially as replay processing, database persistence, and statistical calculations were implemented.",
        ],

        bulletPoints: [
          "Completed 8 of 22 planned development tasks.",
          "Completed 2 of 6 planned development sprints.",
          "Published Milestone 1 and Milestone 2.",
          "Expanded the automated test suite from 254 to 1,424 tests.",
          "Successfully passed 1,323 backend tests and 101 frontend tests.",
          "Achieved 100% statement and branch coverage for the measured Python application code.",
          "Implemented 44 primary gameplay statistics and seven supporting measurements.",
          "Successfully passed my capstone proposal presentation on December 17, 2026.",
        ],

        images: [
          {
            src: "images/journal/december-2026-backend-tests.png",
            alt: "Backend automated test results and Python code coverage report.",
            caption: "Figure 2. Backend regression testing and code coverage validation during Milestone 2.",
          },
          {
            src: "images/journal/december-2026-frontend-tests.png",
            alt: "Frontend automated test results validating application components and behavior.",
            caption: "Figure 3. Frontend automated testing and application validation during Milestone 2.",
          },
        ],
      },

      {
        heading: "Academic Learning and Advisor Feedback",

        paragraphs: [
          "My previous courses in web development, data analysis, machine learning, and human-computer interaction have contributed directly to this project. These courses helped me understand the importance of combining reliable technical implementation with thoughtful interface design.",

          "During my capstone proposal presentation, the committee provided feedback regarding the research methodology and the potential value of involving domain experts. I followed up with my advisor to discuss the proposed direction and submitted my draft Institutional Review Board application.",

          "The final research methodology remains subject to advisor guidance and institutional approval. Participant recruitment and research sessions will not begin until the necessary approval has been obtained.",
        ],
      },

      {
        heading: "Retrospective: What Went Well",

        paragraphs: [
          "Organizing development into manageable tasks helped me maintain consistent progress throughout the month. Using feature branches, pull requests, automated testing, and technical documentation made it easier to validate changes before integrating them into the main application.",

          "I am particularly pleased with the reliability of the replay processing foundation and the progress made toward establishing a maintainable statistical analysis system.",
        ],
      },

      {
        heading: "Retrospective: What Could Improve",

        paragraphs: [
          "Some technical tasks required more investigation than initially anticipated, particularly when reviewing statistical measurement definitions and resolving compatibility issues.",

          "Moving forward, I want to improve how I allocate time between development, research, documentation, and advisor communication. I also plan to capture more visual documentation throughout development instead of collecting screenshots only after completing a milestone.",

          "These improvements should help me communicate my progress more effectively and maintain a clearer record of the project's iterative development.",
        ],
      },

      {
        heading: "Preparing for the Next Phase",

        paragraphs: [
          "The next development sprint will focus on transforming the existing statistical foundation into a usable dashboard interface. Planned features include statistical visualizations, dashboard organization, and customization capabilities.",

          "With replay processing and statistical retrieval established, I am prepared to shift more attention toward accessibility, information presentation, and user-centered design.",

          "Future journal entries will document these developments, the challenges encountered, and how feedback influences the application's design.",
        ],
      },
    ],
  },
];

export function getJournalEntry(
  slug: string
): JournalEntry | undefined {
  return journalEntries.find(
    (entry) => entry.slug === slug
  );
}

export function getJournalEntries(): JournalEntry[] {
  return [...journalEntries].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );
}

export function formatJournalDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}