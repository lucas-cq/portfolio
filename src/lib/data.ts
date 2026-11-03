// Canonical production origin (Vercel + lucascummings.ca).
export const siteUrl = "https://lucascummings.ca";

export const profile = {
  name: "Lucas Cummings",
  handle: "lucasCummings",
  role: "Software Engineer",
  location: "Calgary, AB",
  email: "lucas.cummings024@gmail.com",
  phone: "(368) 399-1591",
  availability: "Open to roles in Calgary or fully remote across Canada",
  summary:
    "I ship TypeScript, Node.js, and React products to production. I owned a FINTRAC-registered Canadian remittance platform end to end, including KYC/AML onboarding and Interac e-Transfer reconciliation, and shipped a production OpenAI LLM integration. I'm comfortable working directly with clients and non-technical stakeholders.",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/lucas-cq", handle: "@lucas-cq" },
  { label: "LinkedIn", href: "https://linkedin.com/in/lucas-cummings", handle: "in/lucas-cummings" },
  { label: "Email", href: "mailto:lucas.cummings024@gmail.com", handle: "lucas.cummings024@gmail.com" },
];

export const navLinks = [
  { label: "about", href: "#about" },
  { label: "projects", href: "#projects" },
  { label: "skills", href: "#skills" },
  { label: "journey", href: "#journey" },
];

export type SkillGroup = {
  key: string;
  label: string;
  items: string[];
};

// Mirrors the resume's groups, ordered so each row of the grid holds
// similarly sized cards (large row first, then the shorter ones).
export const skills: SkillGroup[] = [
  {
    key: "cloud-devops",
    label: "Cloud & DevOps",
    items: [
      "Google Cloud Platform",
      "Cloud Functions",
      "Vercel",
      "Linux",
      "Cloudflare",
      "DNS",
      "CI/CD",
      "Git / GitHub",
      "Vitest",
    ],
  },
  {
    key: "fintech-compliance",
    label: "Fintech & Compliance",
    items: [
      "FINTRAC MSB compliance",
      "KYC/AML (Sumsub)",
      "Interac e-Transfer",
      "payment reconciliation",
      "2FA",
      "encryption",
      "audit trails",
    ],
  },
  {
    key: "ai",
    label: "AI",
    items: [
      "OpenAI API (production)",
      "LLM classification",
      "structured output",
      "AI evaluation",
      "Claude Code",
    ],
  },
  {
    key: "backend-data",
    label: "Backend & Data",
    items: [
      "Node.js",
      "REST APIs",
      "webhooks",
      "PostgreSQL",
      "database schema design",
      "Drizzle ORM",
      "Firebase",
    ],
  },
  {
    key: "languages",
    label: "Languages",
    items: ["TypeScript", "JavaScript", "SQL", "Dart"],
  },
  {
    key: "frontend-mobile",
    label: "Frontend & Mobile",
    items: ["React", "Next.js", "Flutter (iOS, Android, web)"],
  },
];

export type Project = {
  name: string;
  category: string;
  year: string;
  description: string;
  highlights: string[];
  stack: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Universe Money Transfer",
    category: "Fintech · Remittance Platform",
    year: "2024–2026",
    featured: true,
    description:
      "A FINTRAC-registered Canadian money services business shipped to iOS, Android, and web from one Flutter codebase. I owned the platform end to end, from solution design and estimation through deployment, production monitoring, and iteration.",
    highlights: [
      "Built the Interac e-Transfer reconciliation engine where no direct API existed at our scale: idempotent matching, duplicate detection, retry handling, and partial-match resolution against live money movement.",
      "Integrated Sumsub KYC/AML verification into onboarding so every customer cleared identity checks before sending money, with 2FA, encryption, and audit records kept for FINTRAC compliance review.",
      "Designed the PostgreSQL schemas and data layer on a serverless GCP and Firebase backend (Cloud Functions, Auth, FCM) to track real-time transaction state.",
      "Caught and fixed a silent payment-matching bug in AI-generated code: a regex that failed to mark e-Transfers as paid when the memo had extra text.",
    ],
    stack: ["TypeScript", "Node.js", "PostgreSQL", "Flutter", "GCP", "Firebase", "Sumsub"],
  },
  {
    name: "Bank Statement Review Tool",
    category: "AI · Data",
    year: "2026",
    description:
      "A review tool that flags large deposits and uses an LLM with schema-validated structured output to categorize them, routing invalid or low-confidence results to human review.",
    highlights: [
      "Append-only schema giving an auditable history of AI suggestions and reviewer decisions",
      "Idempotent ingestion, a concurrency test, and an evaluation harness for AI accuracy",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle", "OpenAI API"],
  },
  {
    name: "D-MAC Life Safety",
    category: "Client · Web",
    year: "2026",
    description:
      "A marketing site for a Calgary fire, life safety, and security contractor, built and deployed working directly with the owner through review rounds.",
    highlights: [
      "Scoped and iterated directly with a non-technical owner",
      "Shipped on Vercel",
    ],
    stack: ["Next.js", "TypeScript", "Vercel"],
  },
  {
    name: "AI Lead Classifier",
    category: "AI · Automation",
    year: "2023",
    description:
      "A production AI integration: a Node.js service on the OpenAI API that classifies and filters every inbound HubSpot lead, removing 100% of manual lead review for the sales team.",
    highlights: [
      "OpenAI-driven classification wired into the HubSpot lead pipeline",
      "Removed 100% of manual lead triage for the sales team",
    ],
    stack: ["Node.js", "OpenAI API", "Webhooks"],
  },
];

export type TimelineEntry = {
  role: string;
  org: string;
  location: string;
  period: string;
  points: TimelinePoint[];
  tag: string;
};

/**
 * A bullet is either plain text, or text with a single inline link.
 * (Split into parts because this is a .ts module and can't hold JSX.)
 */
export type TimelinePoint =
  | string
  | {
      before?: string;
      link: { href: string; text: string };
      after?: string;
    };

export const journey: TimelineEntry[] = [
  {
    role: "Founder",
    org: "Strobe",
    location: "Calgary, AB",
    period: "Nov 2026 – Present",
    tag: "Founder",
    points: [
      {
        before: "Building Strobe, ",
        link: { href: "https://strobehq.com/", text: "fire inspection software" },
        after:
          " for Alberta fire and life safety contractors: inspections, reporting and quoting in one app.",
      },
      "Designed and launched the marketing site on Next.js and Vercel.",
    ],
  },
  {
    role: "Independent Software Developer",
    org: "Self-employed",
    location: "Calgary, AB",
    period: "Jun 2026 – Present",
    tag: "Current",
    points: [
      "Building and deploying a marketing website for D-MAC Life Safety Inc., a Calgary fire, life safety and security contractor, working directly with the owner in review rounds and shipping on Vercel.",
      "Built a bank statement review tool (Next.js, TypeScript, PostgreSQL, Drizzle) that flags large deposits and uses an LLM with schema-validated structured output to categorize them, routing invalid or low-confidence results to human review.",
      "Designed an append-only schema for an auditable history of AI suggestions and reviewer decisions, with idempotent ingestion, a concurrency test and an evaluation harness for AI accuracy.",
    ],
  },
  {
    role: "Software Engineer",
    org: "Universe Money Transfer (FINTRAC-registered MSB)",
    location: "Calgary, AB",
    period: "Feb 2024 – May 2026",
    tag: "Fintech",
    points: [
      "Owned the remittance platform end to end, from solution design and estimation through deployment, production monitoring and iteration, in TypeScript, Node.js, PostgreSQL and Google Cloud.",
      "Built the Interac e-Transfer reconciliation engine where no direct API existed at our scale: idempotent matching, duplicate detection, retry handling and partial-match resolution against live money movement.",
      "Integrated Sumsub KYC/AML verification into onboarding so every customer cleared identity checks before sending money, with 2FA, end-to-end encryption and audit records kept for FINTRAC compliance review.",
      "Designed the PostgreSQL schemas and data layer on a serverless GCP and Firebase backend (Cloud Functions, Auth, FCM) to track real-time transaction state.",
      "Shipped to iOS, Android and web from one Flutter codebase, owning CI/CD, release management and app store submissions.",
      "Caught and fixed a silent payment-matching bug in AI-generated code: a regex that failed to mark e-Transfers as paid when the memo had extra text.",
    ],
  },
  {
    role: "Software Engineer",
    org: "GrowME Marketing",
    location: "Calgary, AB",
    period: "Jan 2022 – Feb 2024",
    tag: "Agency",
    points: [
      "Shipped a production AI integration: a Node.js service on the OpenAI API that classifies and filters every inbound HubSpot lead, removing 100% of manual lead review for the sales team.",
      "Delivered Next.js and React web apps with third-party API and webhook integrations for SMB and enterprise clients, scoping requirements directly with non-technical stakeholders.",
      "Ran hosting and infrastructure for client sites: Linux servers, Cloudflare and DNS (SPF/DMARC), backups and Google Workspace administration.",
    ],
  },
  {
    role: "Web Developer Certificate, with Honours",
    org: "SAIT (Southern Alberta Institute of Technology)",
    location: "Calgary, AB",
    period: "2022",
    tag: "Education",
    points: [
      "Graduated the SAIT Web Developer program with Honours.",
    ],
  },
];

export const stats = [
  { value: "4+", label: "Years in production" },
  { value: "3", label: "Platforms shipped" },
  { value: "100%", label: "Lifecycle ownership" },
];
