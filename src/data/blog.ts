export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  status: "coming_soon" | "draft" | "published";
  date?: string;
  tags?: string[];
  slug?: string;
}

export const blogPosts: BlogPost[] = [
  { id: 1, title: "Docker Sandbox Deep-Dive", excerpt: "How Hermes isolates agent execution with zero host access.", status: "coming_soon", tags: ["security", "docker"] },
  { id: 2, title: "Telegram Bot Setup Guide", excerpt: "Connect Hermes to Telegram in under 10 minutes.", status: "coming_soon", tags: ["telegram", "gateway"] },
  { id: 3, title: "Multi-Agent Orchestration", excerpt: "Running coordinated agent teams for complex workflows.", status: "coming_soon", tags: ["agents", "orchestration"] },
];

export const blogMeta = {
  title: "FIELD NOTES",
  description: "Articles, tutorials, and insights from building with Hermes Agent. Security deep-dives, Telegram bots, WhatsApp agents, Docker workflows — as we learn, we share.",
};
