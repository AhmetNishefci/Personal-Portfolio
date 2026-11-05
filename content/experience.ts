export const experience = [
  {
    company: "AIOS (Fella Health)",
    role: "Senior Software Engineer",
    note: "Company-wide layoff",
    period: "Feb 2025 — Oct 2026",
    current: false,
    summary: "",
    highlights: [
      "Core engineer through 40× growth to 200,000+ patients and $400M+ ARR; owned patient-facing, clinical-ops and platform systems across four consumer brands. Took complete modules end-to-end — scoping, build, production deployment and maintenance — across NestJS, Next.js, React Native, PostgreSQL and AWS.",
      "Shipped the patient marketplace (pharmacy selection, prescription upload, checkout) from spec to production, processing 38,000 orders a month.",
      "Cut care-team billing ops 65% (about 22 hours a week) by designing billing tickets and automated failed-payment and enrollment-driven flows, replacing a spreadsheet process.",
      "Built org-aware dynamic theming across a multi-tenant platform serving four brands, removing per-tenant frontend forks and three duplicated deploy pipelines.",
      "Worked on Jesse, an agentic AI system for growth and support; instrumented every run with Langfuse tracing and eval scoring, lifting task success 61% to 84%.",
      "Moved long-running document and order jobs onto BullMQ with retry, backoff and idempotency keys; p95 from 11s to 480ms, duplicate-job incidents to zero.",
      "Operated in a seven-person PLG squad; authored nine design docs, reviewed about 40 PRs a month and unblocked two junior engineers.",
    ],
    stack: [
      "TypeScript", "NestJS", "Next.js", "React Native", "PostgreSQL", "AWS",
      "BullMQ", "Langfuse", "React", "Node.js", "Prisma", "Redis", "GraphQL",
      "REST", "Agentic AI",
    ],
  },
  {
    company: "Dcoding Labs",
    role: "Software Engineer (client: Levitree, US)",
    note: "",
    period: "Feb 2024 — Feb 2025",
    current: false,
    summary: "",
    highlights: [
      "Sole engineer on Levitree, a US flood-mitigation platform; built the Three.js simulation layer — real-time terrain rendering, water-level propagation and per-property risk visualization across 40 US regions. Implemented and tuned the terrain and elevation algorithms behind flood-extent projection, validated against historical flood records per region.",
      "Integrated the platform with Levitree's field hardware — lift machines that raise structure floor levels — syncing device state, actuator commands and telemetry into a live operator console. Shipped fleet health, per-unit control, scheduling and diagnostics for 180 units used by 60 field installers.",
      "Worked directly with the US client across a six-person distributed team; owned architecture, review and release.",
    ],
    stack: ["Three.js", "WebGL", "TypeScript", "React", "Node.js"],
  },
  {
    company: "Adscribe",
    role: "Software Engineer",
    note: "",
    period: "Aug 2022 — Feb 2024",
    current: false,
    summary: "",
    highlights: [
      "Designed permission-based sharing across jobs, candidates, companies and documents — 12 roles, 46 permission scopes — unblocking six enterprise deals gated on granular access control.",
      "Built configurable CV generation (templates, live preview, PDF export) used by 900 recruiters to produce 14,000 CVs a month, replacing manual formatting.",
      "Moved campaign and document generation off the request path onto BullMQ; p95 from 9s to 520ms.",
      "Added a CI version-consistency gate in GitHub Actions; stale-deploy defects from about six a month to zero.",
      "Raised critical-path coverage with Jest and Cypress smoke suites; caught 31 regressions pre-release.",
    ],
    stack: ["TypeScript", "React", "GraphQL", "Prisma", "PostgreSQL", "BullMQ", "RedwoodJS", "Node.js"],
  },
  {
    company: "Pabau",
    role: "Software Engineer",
    note: "",
    period: "Jan 2021 — Aug 2022",
    current: false,
    summary: "",
    highlights: [
      "Shipped 23 healthcare product features end-to-end across React, Next.js, GraphQL, NestJS, Prisma and PostgreSQL, serving 1,400 clinics.",
      "Led responsive redesign across 11 surfaces, reducing mobile layout defects 38%.",
      "Implemented 2FA organization-wide, cutting account-takeover incidents from about seven a quarter to one.",
    ],
    stack: ["React", "Next.js", "GraphQL", "NestJS", "PostgreSQL", "TypeScript", "Prisma"],
  },
  {
    company: "Starswapp",
    role: "Software Engineer",
    note: "",
    period: "Nov 2019 — Jan 2021",
    current: false,
    summary: "",
    highlights: [
      "Delivered CareFree, a Swiss car-service platform — 12,000 monthly active users.",
      "Built Airpop, a React Native social app — 45,000 installs.",
    ],
    stack: ["React", "React Native", "Node.js", "REST APIs"],
  },
] as const;

export const capabilities = [
  {
    title: "Product Engineering",
    description:
      "Customer-facing experiences, from the browser to native mobile.",
    stack: ["TypeScript", "React", "Next.js", "React Native"],
  },
  {
    title: "Backend & Systems",
    description: "The APIs, services and data models that make a product work.",
    stack: ["Node.js", "NestJS", "GraphQL", "REST", "PostgreSQL", "Prisma"],
  },
  {
    title: "Infrastructure & Async Systems",
    description:
      "Cloud infrastructure, background workflows and dependable releases.",
    stack: ["AWS", "Redis", "BullMQ", "GitHub Actions"],
  },
  {
    title: "AI Engineering",
    description:
      "Agentic systems connected to real workflows, with visibility into their behavior.",
    stack: [
      "Agentic AI",
      "Langfuse",
      "LLM-powered workflows",
      "AI observability",
    ],
  },
] as const;
