export const experiences = [
  {
    company: "MehtA+",
    role: "App Development Mentor (Contract)",
    period: "May 2026 — Present",
    points: [
      "Mentor students building VirusWatch for the Congressional App Challenge. Guide them through React component design, symptom selection, and navigation so they can implement each feature independently.",
      "Teach students to debug React state, configure the Gemini API, and test Node.js endpoints.",
    ],
    tech: ["React", "Vite", "JavaScript", "Node.js", "Gemini API"],
  },
  {
    company: "TradingFlow",
    role: "Full-Stack Developer Intern",
    period: "July 2024 — July 2025",
    location: "Redmond, WA",
    points: [
      "Built interactive options charts in React and Next.js with TypeScript. Connected them to ClickHouse-backed APIs so users could download the underlying financial data on demand.",
      "Optimized page rendering and financial data queries, contributing to a 30% increase in user engagement.",
      "Integrated Clerk with Stripe to restrict access to paid features based on each user’s subscription.",
    ],
    tech: ["Next.js", "React", "TypeScript", "ClickHouse", "Stripe", "Clerk"],
  },
];
export interface Project {
  id: string;
  title: string;
  category: string;
  period: string;
  description: string;
  points: string[];
  tech: string[];
  image?: string;
  github?: string;
  demo?: string;
}
export const projects: Project[] = [
  {
    id: "career-path",
    title: "Careerpath",
    category: "FULL STACK APPLICATION",
    period: "May 2026 — Present",
    description: "An application tracker that matches Gmail messages to job applications alongside interview schedules and follow-up reminders.",
    points: [
      "Built a Chrome extension that lets users preview saved answers, choose fields to fill, and verify the values retained by each form.",
      "Protected private résumés with Clerk access checks and expiring download links. Verified user isolation with PostgreSQL integration tests and Playwright.",
    ],
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Clerk",
      "AWS S3",
    ],
    image: "/career-path-applications.png",
  },
  {
    id: "yourgrocer",
    title: "YourGrocer Data Pipeline",
    category: "UIUC coursework",
    period: "Fall 2026",
    description: "A three-stage Databricks workflow that turns grocery transactions into household profiles and consent-filtered partner exports.",
    points: [
      "Derived household attributes, built profiles, and generated exports in Delta Lake.",
      "Applied sensitivity and licensing tags in Unity Catalog. Used consent records and pseudonymous IDs to limit the customer data shared with partners.",
    ],
    tech: ["Databricks", "PySpark", "Spark SQL", "Delta Lake", "Unity Catalog"],
  },
  {
    id: "forma",
    title: "Forma",
    category: "MOBILE & AI",
    period: "Mar 2026 — Sept 2026",
    description: "A bilingual weight tracker with a food diary. Users can photograph or describe a meal, review calorie and nutrient estimates, and edit entries before saving.",
    points: [
      "Moved OpenRouter requests to Firebase Cloud Functions to keep credentials off devices, validate responses, and enforce consent and usage limits.",
    ],
    tech: ["React Native", "Expo", "TypeScript", "Firebase", "Cloud Functions", "OpenRouter"],
    image: "/weight-tracker.webp",
    github: "https://github.com/Rose-Wei10/weight-tracker-app",
  },
  {
    id: "academic-world",
    title: "Academic World Dashboard",
    category: "DATA & VISUALIZATION",
    period: "June 2025 — Aug 2025",
    description:
      "Interactive research analytics across relational, document, and graph databases.",
    points: [
      "Faculty and publication search, rankings, and side-by-side university comparisons.",
      "MySQL, MongoDB, and Neo4j integrations with indexing and transactions to support research metrics and visualizations.",
    ],
    tech: ["Python", "Dash", "Plotly", "MySQL", "MongoDB", "Neo4j"],
    image: "/academic-dashboard.webp",
    github: "https://github.com/CS411DSO-SU25/RongWei",
    demo: "https://www.youtube.com/watch?v=n4ST6as_j3o",
  },
  {
    id: "anniversary-report",
    title: "GeoEngineers Anniversary Report Tool",
    category: "GEOENGINEERS · CORPORATE ALLIANCE PROGRAM",
    period: "Sept 2023 — June 2024",
    description: "Employee milestone tracking and anniversary reporting.",
    points: [
      "Spreadsheet imports, employee search, and filtering backed by PostgreSQL.",
      "Deployed the full-stack application on AWS and developed Node.js notifications for anniversaries and milestones.",
    ],
    tech: ["React", "Node.js", "PostgreSQL", "AWS"],
    image: "/anniversary-tool.webp",
  },
];
