export type BlogPost = {
  title: string;
  slug: string;
  href: string;
  description: string;
  dateLabel: string;
  datePublished: string;
  keywords: string[];
  tags: string[];
  og?: {
    description?: string;
    accent?: string;
  };
};

export const blogPosts: BlogPost[] = [
  {
    title: "How I built my portfolio",
    slug: "how-i-built-my-portfolio",
    href: "/blog/how-i-built-my-portfolio",
    description:
      "How I built shivamtaneja.com, my portfolio as a full stack developer. Next.js, MDX, a Groq chat, and what one page list taught me.",
    dateLabel: "Dec 2, 2026",
    datePublished: "2026-12-02",
    keywords: [
      "Shivam Taneja",
      "shivam taneja full stack developer",
      "full stack developer",
      "shivamtaneja.com",
      "Next.js portfolio",
      "Shivam Taneja portfolio",
    ],
    tags: ["Next.js", "React", "TypeScript", "Groq"],
    og: {
      description: "my portfolio at shivamtaneja.com. how I built it.",
    },
  },
  {
    title: "Building Tiltbot",
    slug: "building-tiltbot",
    href: "/blog/building-tiltbot",
    description:
      "How I built Tiltbot, an AI gaming roast generator for witty, non-toxic comebacks. Pick a game, context, and tone, and Groq writes the roasts.",
    dateLabel: "Nov 26, 2026",
    datePublished: "2026-11-26",
    keywords: [
      "Tiltbot",
      "Tilt-Bot",
      "tiltbot",
      "AI gaming roast generator",
      "non-toxic comebacks",
      "Groq AI",
      "Shivam Taneja",
      "Next.js",
      "NestJS",
    ],
    tags: ["Next.js", "React", "NestJS", "Groq AI"],
    og: {
      description:
        "an AI gaming roast generator for witty, non-toxic comebacks. how I built it.",
    },
  },
  {
    title: "Building Bhondu Game",
    slug: "building-bhondu-game",
    href: "/blog/building-bhondu-game",
    description:
      "How I built Bhondu Life, a desi turn-based life simulator. Daily situations, choices, a leaderboard, and what shipping the game taught me.",
    dateLabel: "Nov 23, 2026",
    datePublished: "2026-11-23",
    keywords: [
      "Bhondu Game",
      "Bhondu Life",
      "bhondu game",
      "bhondu life",
      "bhondugame",
      "desi life simulator",
      "turn-based game",
      "Shivam Taneja",
    ],
    tags: ["React Native", "Next.js", "NestJS", "Firebase"],
    og: {
      description: "a desi turn-based life simulator. how I built it.",
    },
  },
  {
    title: "Building Chat Mingle",
    slug: "building-chat-mingle",
    href: "/blog/building-chat-mingle",
    description:
      "How I built Chat Mingle, a real-time chat app with React and Firebase. Auth, live messages, and what shipping a small chat room taught me.",
    dateLabel: "Nov 16, 2026",
    datePublished: "2026-11-16",
    keywords: [
      "Chat Mingle",
      "chat mingle",
      "chatmingle",
      "real-time chat app",
      "React Firebase chat",
      "Shivam Taneja",
      "Vite chat app",
    ],
    tags: ["React", "Firebase", "Vite", "SASS"],
    og: {
      description:
        "a real-time chat app with React and Firebase. how I built it.",
      accent: "#38bdf8",
    },
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
