import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    id: "rocket-league-analytics",

    title: "Rocket League Analytics Dashboard",

    category: "Graduate Capstone",

    description:
      "An expert-informed, customizable analytics platform combining gameplay statistics, software engineering, and human-computer interaction.",

    problem:
      "Complex gameplay statistics can be difficult to interpret when information is not organized around user needs.",

    solution:
      "Develop a customizable dashboard supported by automated replay processing, structured statistical analysis, and user-centered design.",

    status: "In Development",

    technologies: [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "Pytest",
      "Vitest",
    ],

    highlights: [
      "Automated replay upload and processing",
      "44 primary gameplay statistics",
      "1,424 passing automated tests at Milestone 2",
      "Human-computer interaction research",
      "Structured milestone-based development",
    ],

    featured: true,
    internalPath: "/capstone",
  },

  {
    id: "home-management-system",

    title: "Home Management System",

    category: "Mobile Application",

    description:
      "A household management application that combines recurring cleaning responsibilities with long-term home maintenance.",

    problem:
      "Household responsibilities and appliance maintenance are often tracked through disconnected tools or informal reminders.",

    solution:
      "Provide a centralized application for organizing household zones, recurring tasks, and home system maintenance.",

    status: "In Development",

    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
    ],

    highlights: [
      "Recurring task management",
      "Room-based household organization",
      "Home system maintenance tracking",
      "Database-backed task persistence",
      "Cross-platform application development",
    ],
  },

  {
    id: "koellite-learning",

    title: "Koellite Learning",

    category: "Accessible Web Application",

    description:
      "An educational platform designed around personalized learning and accessible interface design for children.",

    problem:
      "Educational applications may introduce unnecessary distractions, inconsistent layouts, or accessibility barriers.",

    solution:
      "Develop a welcoming learning environment with customizable profiles, predictable navigation, and accessibility settings.",

    status: "Prototype",

    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "CSS",
      "LocalStorage",
    ],

    highlights: [
      "Personalized learner profiles",
      "Customizable color themes",
      "Large-text accessibility settings",
      "Consistent interface layouts",
      "User-centered educational design",
    ],
  },

  {
    id: "trackmania-replay-parser",

    title: "Trackmania Replay Parser",

    category: "Esports Data Automation",

    description:
      "An internal esports automation tool developed to streamline replay submission and statistical reporting.",

    problem:
      "Manually processing competitive match results creates additional administrative work and opportunities for inconsistent data.",

    solution:
      "Automate replay data processing and organize statistical results into structured reporting outputs.",

    status: "Initial Version Delivered",

    technologies: [
      "Google Apps Script",
      "JavaScript",
      "PostgreSQL",
      "Google Sheets",
      "Data Automation",
    ],

    highlights: [
      "Automated replay data processing",
      "Driver performance statistics",
      "Structured match reporting",
      "Data validation and error handling",
      "Internal esports workflow integration",
    ],
  },

  {
    id: "rocket-league-tryout-analyzer",

    title: "Rocket League Tryout Analyzer",

    category: "Backend Development",

    description:
      "A replay analysis prototype that extracts structured match and player statistics to support competitive esports evaluations.",

    problem:
      "Evaluating competitive players across multiple matches can require substantial manual review.",

    solution:
      "Parse replay files and present structured match summaries and individual performance statistics.",

    status: "Prototype",

    technologies: [
      "Node.js",
      "Express.js",
      "JavaScript",
      "REST APIs",
      "Replay Parsing",
    ],

    highlights: [
      "Rocket League replay parsing",
      "Individual player statistics",
      "Match summary generation",
      "Goal event extraction",
      "Support for 2v2 and 3v3 test replays",
    ],
  },

  {
    id: "modmail-infrastructure",

    title: "Discord Modmail Infrastructure",

    category: "Infrastructure & Technical Support",

    description:
      "Maintenance and troubleshooting of a containerized Discord moderation support application.",

    problem:
      "Application configuration and networking issues prevented reliable access to moderation logs.",

    solution:
      "Investigate the deployment environment, correct container networking configuration, and document the resolution.",

    status: "Maintenance",

    technologies: [
      "Docker",
      "DigitalOcean",
      "Node.js",
      "Linux",
      "GitHub",
    ],

    highlights: [
      "Container deployment troubleshooting",
      "Network and port configuration",
      "Persistent application storage",
      "Service availability validation",
      "Technical documentation",
    ],

    repositoryUrl:
      "https://github.com/Minor-League-Esports/modmail",
  },
];