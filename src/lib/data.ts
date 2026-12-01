// Canonical production origin (Vercel + lucascummings.ca).
export const siteUrl = "https://lucascummings.ca";

export const profile = {
  name: "Lucas Cummings",
  role: "Software Engineer",
  location: "Calgary, AB",
  email: "hello@lucascummings.ca",
  heroLead:
    "Software engineer in Calgary. I build products end to end, from the database to the App Store.",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/lucas-cq", handle: "@lucas-cq" },
  { label: "LinkedIn", href: "https://linkedin.com/in/lucas-cummings", handle: "in/lucas-cummings" },
  { label: "Email", href: "mailto:hello@lucascummings.ca", handle: "hello@lucascummings.ca" },
];

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
];

export type SkillGroup = { label: string; items: string[] };

// 37 items. Every Strobe entry was checked against the monorepo's package.json files.
export const skills: SkillGroup[] = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "SQL", "Dart"] },
  {
    label: "Frontend and mobile",
    items: ["React", "Next.js", "React Native", "Flutter"],
  },
  {
    label: "Backend and data",
    items: [
      "Node.js",
      "Hono",
      "PostgreSQL",
      "Drizzle",
      "pg-boss",
      "REST APIs",
      "webhooks",
      "Firebase",
    ],
  },
  { label: "Offline and sync", items: ["PowerSync", "offline-first data"] },
  {
    label: "Cloud and DevOps",
    items: [
      "Google Cloud (Cloud Run, Cloud SQL, Cloud Storage)",
      "Docker",
      "Vercel",
      "GitHub Actions",
      "Cloudflare",
      "Linux",
      "DNS",
      "Sentry",
    ],
  },
  {
    label: "Payments and compliance",
    items: [
      "Stripe Billing",
      "FINTRAC MSB compliance",
      "KYC/AML (Sumsub)",
      "Interac e-Transfer reconciliation",
      "audit trails",
    ],
  },
  { label: "Testing", items: ["Vitest", "Playwright"] },
  {
    label: "AI",
    items: [
      "OpenAI API in production",
      "structured output",
      "evaluation",
      "Claude Code",
    ],
  },
];

export type Shot = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectLink = { label: string; href: string };

export type Project = {
  name: string;
  label: string;
  subtitle?: string;
  intro: string;
  bullets: string[];
  tags: string[];
  links?: ProjectLink[];
  size: "featured" | "large" | "small";
};

export const strobeShots = {
  phone: {
    src: "/strobe/strobe-inspection.v2.webp",
    alt: "Strobe phone app during a fire alarm inspection, devices passing",
    width: 780,
    height: 1688,
  } satisfies Shot,
  deadlines: {
    src: "/strobe/strobe-deadlines.v2.webp",
    alt: "Strobe office web app showing fire department filing deadlines by city",
    width: 1560,
    height: 1140,
  } satisfies Shot,
  report: {
    src: "/strobe/strobe-report.v2.webp",
    alt: "A CAN/ULC-S536 fire alarm inspection report in Strobe, signed and issued as a PDF",
    width: 1600,
    height: 1200,
  } satisfies Shot,
};

export const projects: Project[] = [
  {
    name: "Strobe",
    label: "Founder, since November 2026",
    subtitle: "Fire alarm inspection software for Canadian contractors",
    size: "featured",
    intro:
      "Fire alarm techs still inspect buildings with clipboards and spreadsheets, then retype everything into a report. Strobe does the inspection on a phone, builds the CAN/ULC-S536 report, quotes the repairs and tracks each city's filing deadline.",
    bullets: [
      "Built a phone app for techs (React Native and Expo) and a web app for the office (Next.js) in one TypeScript monorepo on pnpm and Turborepo, sharing the business rules.",
      "Made it offline-first with PowerSync. Techs work in basements with no signal, and everything syncs when they're back, with the server deciding what each account is allowed to change.",
      "Generates S536 inspection reports as PDFs from a Docker worker on Google Cloud. Customer data is stored in Canada (Toronto).",
      "Wrote a deadline engine for 7 Alberta fire departments' reporting rules: calendar days vs Alberta business days, stop conditions, and email drafts. It's built from each city's published documents and rules confirmed by email with the fire departments.",
      "Built Stripe subscription billing with volume pricing and a 30-day trial with no card. Read-only mode is enforced on the server and on phones that are offline.",
      "Covered it with 1,700+ automated tests across the API, sync, web and phone, plus Playwright end-to-end runs in CI.",
    ],
    tags: [
      "TypeScript",
      "React Native",
      "Next.js",
      "PowerSync",
      "PostgreSQL",
      "Google Cloud",
      "Stripe",
    ],
    links: [
      { label: "strobehq.com", href: "https://strobehq.com/" },
      { label: "How it works", href: "https://strobehq.com/#how-it-works" },
    ],
  },
  {
    name: "Universe Money Transfer",
    label: "Software engineer, 2024 to 2026",
    subtitle: "A FINTRAC-registered Canadian remittance platform",
    size: "large",
    intro:
      "A FINTRAC-registered money services business shipped to iOS, Android and web from one Flutter codebase. I owned the platform end to end, from solution design and estimation through deployment, production monitoring and iteration.",
    bullets: [
      "Built the Interac e-Transfer reconciliation engine where no direct API existed at our scale: idempotent matching, duplicate detection, retry handling and partial-match resolution against live money movement.",
      "Integrated Sumsub KYC/AML verification into onboarding so every customer cleared identity checks before sending money, with 2FA, encryption in transit and at rest, and audit records kept for FINTRAC compliance review.",
      "Designed the PostgreSQL schemas and data layer on a serverless Google Cloud and Firebase backend (Cloud Functions, Auth, FCM) to track real-time transaction state.",
    ],
    tags: ["TypeScript", "Node.js", "PostgreSQL", "Flutter", "Google Cloud", "Sumsub"],
  },
  {
    name: "Bank Statement Review Tool",
    label: "2026",
    size: "small",
    intro:
      "A review tool that flags large deposits and uses an LLM with schema-validated structured output to categorize them, routing invalid or low-confidence results to human review.",
    bullets: [],
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle", "OpenAI API"],
  },
  {
    name: "D-MAC Life Safety",
    label: "2026",
    size: "small",
    intro:
      "A marketing site for a Calgary fire, life safety and security contractor, built and deployed working directly with the owner through review rounds.",
    bullets: [],
    tags: ["Next.js", "TypeScript", "Vercel"],
  },
  {
    name: "AI Lead Classifier",
    label: "2023",
    size: "small",
    intro:
      "A production AI integration: a Node.js service on the OpenAI API that classifies and filters every inbound HubSpot lead, removing 100% of manual lead review for the sales team.",
    bullets: [],
    tags: ["Node.js", "OpenAI API", "Webhooks"],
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
    org: "Strobe Labs Inc.",
    location: "Calgary, AB",
    period: "Nov 2026 – Present",
    tag: "Current",
    points: [
      {
        before: "Building ",
        link: { href: "https://strobehq.com/", text: "fire inspection software" },
        after:
          " for Alberta fire alarm contractors: a React Native app for techs and a Next.js app for the office, offline-first with PowerSync so inspections keep working in basements with no signal.",
      },
      "Generate CAN/ULC-S536 reports as PDFs from a Docker worker on Google Cloud, and wrote the deadline engine covering 7 Alberta fire departments' filing rules.",
      "Built Stripe subscription billing with a 30-day trial, and incorporated and run the company.",
    ],
  },
  {
    role: "Independent Software Developer",
    org: "Self-employed",
    location: "Calgary, AB",
    period: "Jun 2026 – Nov 2026",
    tag: "Contract",
    points: [
      "Built a bank statement review tool (Next.js, TypeScript, PostgreSQL, Drizzle) that flags large deposits and uses an LLM with schema-validated structured output to categorize them, routing invalid or low-confidence results to human review.",
      "Designed an append-only schema for an auditable history of AI suggestions and reviewer decisions, with idempotent ingestion, a concurrency test and an evaluation harness for AI accuracy.",
      "Built and deployed a marketing website for D-MAC Life Safety Inc., working directly with the owner in review rounds and shipping on Vercel.",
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
      "Integrated Sumsub KYC/AML verification into onboarding so every customer cleared identity checks before sending money, with 2FA, encryption in transit and at rest, and audit records kept for FINTRAC compliance review.",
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
    points: ["Graduated the SAIT Web Developer program with Honours."],
  },
];
