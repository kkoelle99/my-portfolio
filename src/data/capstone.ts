export const capstone = {
  name: "Rocket League Analytics Dashboard",

  researchTitle:
    "Evaluating an Expert-Informed Customizable Rocket League Analytics Dashboard",

  description:
    "A customizable analytics platform designed to help Rocket League players interpret gameplay performance through meaningful statistics, accessible visualizations, and user-centered interface design.",

  status: "In Development",
  version: "v0.2.0",
  lastUpdated: "2026-12-19",

  academic: {
    institution: "Full Sail University",
    program: "Master of Science in Computer Science",
    track: "Human-Computer Interaction",
    proposalStatus: "Passed",
    proposalDate: "December 17, 2026",
  },

  progress: {
    completedTasks: 8,
    totalTasks: 22,
    completedSprints: 2,
    totalSprints: 6,
    backendTests: 1323,
    frontendTests: 101,
    primaryStatistics: 44,
    supportingMeasurements: 7,
    backendStatementCoverage: 100,
    backendBranchCoverage: 100,
  },

  technologies: {
    frontend: [
      "React",
      "TypeScript",
      "Vite",
    ],

    backend: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "Alembic",
    ],

    database: [
      "PostgreSQL",
      "Docker",
    ],

    testing: [
      "Pytest",
      "Vitest",
      "React Testing Library",
      "Ruff",
    ],

    projectManagement: [
      "Trello",
      "Git",
      "GitHub",
    ],
  },

  milestones: [
    {
      version: "v0.1.0",
      title: "Application Foundation",
      status: "Completed",
      description:
        "Established the development environment, application architecture, database models, API foundation, and initial replay parsing capabilities.",
      achievements: [
        "Frontend and backend architecture",
        "PostgreSQL database integration",
        "Initial replay parsing",
        "254 passing automated tests",
      ],
    },

    {
      version: "v0.2.0",
      title: "Replay Processing and Statistical Analysis",
      status: "Completed",
      description:
        "Implemented replay upload, automatic processing, statistical calculations, database persistence, and statistical retrieval.",
      achievements: [
        "Replay validation and duplicate detection",
        "Automatic replay processing",
        "44 primary gameplay statistics",
        "Seven supporting measurements",
        "1,424 passing automated tests",
      ],
    },

    {
      version: "v0.3.0",
      title: "Dashboard and Customization",
      status: "Upcoming",
      description:
        "Transform the existing statistical foundation into an accessible and customizable dashboard interface.",
      achievements: [
        "Dashboard interface",
        "Statistical visualizations",
        "Dashboard customization",
      ],
    },
  ],

  roadmap: [
    {
      sprint: 1,
      title: "Application Foundation",
      status: "Completed",
    },
    {
      sprint: 2,
      title: "Replay Processing and Statistics",
      status: "Completed",
    },
    {
      sprint: 3,
      title: "Dashboard and Customization",
      status: "Next",
    },
    {
      sprint: 4,
      title: "Aggregation and Comparison",
      status: "Planned",
    },
    {
      sprint: 5,
      title: "Additional Application Features",
      status: "Planned",
    },
    {
      sprint: 6,
      title: "Evaluation and Final Delivery",
      status: "Planned",
    },
  ],
};