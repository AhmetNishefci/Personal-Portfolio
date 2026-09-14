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
    url: "https://apps.apple.com/us/app/wave-nearby/id6760919706",
    linkLabel: "View on the App Store",
    category: "Mobile product / iOS",
    // Add an authentic Wave screenshot here when available. AirPop is a different product.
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
  {
    id: "blue-esim",
    name: "Blue eSIM",
    subtitle: "Global Travel Connectivity Platform",
    description:
      "A connected journey, wherever you land. Local, regional and global mobile-data plans for travelers across 190+ countries.",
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
];
