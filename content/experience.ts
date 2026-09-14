export const experience = [
  {
    company: "AIOS",
    role: "Full-Stack & AI Engineer",
    period: "2025 — Present",
    current: true,
    summary:
      "Building and operating production healthcare and AI systems, with ownership across the product, the platform and the workflows connecting them.",
    highlights: [
      "Lead development and end-to-end ownership of customer-facing products, contributing across architecture, frontend, backend, data, releases and production operations.",
      "Contribute to Jesse, AIOS’s agentic AI system for operational workflows across orders, sales, referrals and the patient journey. Build AI-powered workflows and observability with Langfuse.",
      "Led development of a patient marketplace for pharmacy and product selection, prescription uploads, integrated checkout and payments.",
      "Designed billing-ticket generation and automated workflows for failed payments and enrollment-driven scenarios.",
      "Developed organization-aware capabilities for a multi-tenant platform, including dynamic theming and customer-specific experiences.",
    ],
    stack: [
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "AWS",
      "Redis",
      "BullMQ",
      "GraphQL",
      "REST",
      "Langfuse",
      "Agentic AI",
    ],
  },
  {
    company: "Adscribe",
    role: "Software Engineer",
    period: "2023 — 2025",
    current: false,
    summary:
      "Full-stack SaaS development in the RedwoodJS ecosystem, building document workflows and the systems behind them.",
    highlights: [
      "Built permission-based sharing and configurable CV generation with templates, live editing, preview and PDF export.",
      "Implemented BullMQ workflows and polling for asynchronous document generation, including PDF, CSV and TXT outputs.",
      "Supported production quality through GitHub Actions, Jest, Cypress, Sentry, hands-on QA and code review.",
    ],
    stack: [
      "RedwoodJS",
      "React",
      "GraphQL",
      "Prisma",
      "TypeScript",
      "Node.js",
      "BullMQ",
    ],
  },
  {
    company: "Pabau",
    role: "Software Engineer",
    period: "2022 — 2023",
    current: false,
    summary:
      "Full-stack healthcare software, from responsive product experiences and two-factor authentication to GraphQL caching and data synchronization.",
    highlights: [
      "Delivered and reviewed product changes with Jest and Cypress coverage. Mentored interns, ran standups and supported task execution.",
    ],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "GraphQL",
      "NestJS",
      "Prisma",
      "PostgreSQL",
    ],
  },
  {
    company: "Starswapp",
    role: "Software Engineer",
    period: "2020 — 2022",
    current: false,
    summary:
      "End-to-end delivery of web and mobile client products across automotive services, social discovery, business management, travel and e-commerce.",
    highlights: [],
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
