export type Project = {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  focus: string;
  tags: readonly string[];
  url: string;
  linkLabel: string;
  category: string;
  image?: { src: string; width: number; height: number; alt: string };
};

export const projects: readonly Project[] = [
  {
    id: "wave",
    name: "Wave Nearby",
    subtitle: "Proximity-based social discovery mobile app",
    description:
      "Real-world proximity. A new way to connect. A production mobile app that brings nearby people together through anonymous waves and mutual matches.",
    focus:
      "Nearby-device discovery with Bluetooth Low Energy, anonymous interactions, mutual matching and social-profile sharing. Built with privacy controls, localization, themes, blocking and reporting, through to production iOS release.",
    tags: ["React Native", "Expo", "TypeScript", "Bluetooth LE"],
    url: "https://www.wavenearby.com",
    linkLabel: "Visit Wave Nearby",
    category: "Mobile product / iOS",
    // Add an authentic Wave screenshot here when available. AirPop is a different product.
  },
  {
    id: "mailflow-contract",
    name: "Mailflow Contract",
    subtitle: "Developer Preview · MIT License",
    description:
      "An experimental, dependency-free TypeScript library for transactional email testing, featuring declarative assertions, identity-based message comparison, and structured regression diagnostics.",
    focus:
      "Type-safe comparison and assertion APIs with order-independent message matching. Classifies missing, duplicate, unexpected, and mismatched messages. Zero runtime dependencies and 17 passing tests.",
    tags: ["TypeScript", "Node.js", "Vitest", "pnpm"],
    url: "https://github.com/AhmetNishefci/mailflow-contract",
    linkLabel: "View on GitHub",
    category: "Open Source · Developer Tools",
    image: {
      src: "/projects/mailflow-contract.webp",
      width: 1600,
      height: 800,
      alt: "Illustrated terminal diagnostics for Mailflow Contract showing four message classifications and a 17-test passing summary",
    },
  },
  {
    id: "relay",
    name: "Relay",
    subtitle: "Peer-to-peer field notebook",
    description:
      "A field notebook with no application server. Notes replicate directly between devices and handoffs are acknowledged explicitly, so a team can work offline and reconcile on reconnection.",
    focus:
      "React Native UI over a separate Bare runtime owning Autopass, Corestore and Hyperswarm. Versioned JSON over a framed stream with correlated requests and bounded waits. Acknowledgment stored as its own replicated record.",
    tags: ["React Native", "Bare", "Hyperswarm", "TypeScript"],
    url: "https://github.com/AhmetNishefci/relay-p2p",
    linkLabel: "View Relay",
    category: "Local-first / P2P",
    image: {
      src: "/projects/relay.webp",
      width: 1600,
      height: 800,
      alt: "Relay peer-to-peer field notebook on Android",
    },
  },
  {
    id: "action-item-extractor",
    name: "Action Item Extractor",
    subtitle: "Meeting notes to trackable action items",
    description:
      "Turns rough meeting notes into persisted, trackable action items, built around a hard latency budget rather than a demo.",
    focus:
      "1.5-second provider deadline with no retries to protect the budget, Zod-validated model output, all-or-nothing SQLite transaction, and a structured failure taxonomy by stage.",
    tags: ["TypeScript", "Next.js", "Groq", "Zod", "Vitest"],
    url: "https://github.com/AhmetNishefci/action-item-extractor",
    linkLabel: "View Action Item Extractor",
    category: "AI tool / Reliability",
    image: {
      src: "/projects/action-item-extractor.webp",
      width: 1600,
      height: 800,
      alt: "Meeting notes being converted into structured action items",
    },
  },
  {
    id: "magnivis",
    name: "Magnivis",
    subtitle: "Knowledge-media production pipeline",
    description:
      "A production system for a knowledge-media brand: topic intake, claim-checked drafts, and rendered video with QA frames.",
    focus:
      "Schema-validated content pipeline with a provider-neutral LLM adapter and mandatory claim-review gates. Manifest-bound durable artifacts, Vitest suite, automated QA contact sheets.",
    tags: ["TypeScript", "React", "Remotion", "Vitest"],
    url: "https://github.com/AhmetNishefci/Magnivis",
    linkLabel: "View Magnivis",
    category: "Content system / Automation",
    image: {
      src: "/projects/magnivis.webp",
      width: 1600,
      height: 800,
      alt: "Magnivis production pipeline rendering a narrated video",
    },
  },
  {
    id: "blue-esim",
    name: "Blue eSIM",
    subtitle: "Global Travel Connectivity Platform",
    description:
      "A connected journey, wherever you land. Local, regional and global mobile-data plans for travellers worldwide.",
    focus:
      "A responsive international product experience spanning plan discovery, digital purchasing, checkout and eSIM activation.",
    tags: ["React", "Next.js", "TypeScript", "Node.js"],
    url: "https://blue-esim.com/en",
    linkLabel: "Visit Blue eSIM",
    category: "Digital product / Global",
    image: {
      src: "/projects/blue-esim.webp",
      width: 1600,
      height: 794,
      alt: "Blue eSIM travel connectivity website showing international coverage and local, regional and global plan discovery",
    },
  },
  {
    id: "carefree",
    name: "CareFree",
    subtitle: "Automotive Service Platform",
    description:
      "Making vehicle care easier to navigate. Fixed-price service packages connected to a nationwide partner workshop network in Switzerland.",
    focus:
      "Customer-facing product development: service discovery, pricing, coverage and service locations. A responsive experience built from reusable, maintainable product components.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    url: "https://www.care-free.ch/",
    linkLabel: "Visit CareFree",
    category: "Web platform / Switzerland",
    image: {
      src: "/projects/carefree.webp",
      width: 1600,
      height: 765,
      alt: "CareFree service-location finder with a searchable workshop directory and map of Switzerland",
    },
  },
];
