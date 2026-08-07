export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  status: "coming_soon" | "draft" | "published";
  date?: string;
  tags?: string[];
  slug?: string;
  author?: string;
}

export const blogPosts: BlogPost[] = [
  { id: 1, title: "Docker Sandbox Deep-Dive", excerpt: "How Hermes isolates agent execution with zero host access.", status: "published", date: "2026-08-04", tags: ["security", "docker"], slug: "docker-sandbox-deep-dive", author: "Hermes Engineering" },
  { id: 2, title: "Telegram Bot Setup Guide", excerpt: "Connect Hermes to Telegram in under 10 minutes.", status: "published", date: "2026-08-04", tags: ["telegram", "gateway"], slug: "telegram-bot-setup", author: "Hermes Engineering" },
  { id: 3, title: "Multi-Agent Orchestration", excerpt: "Running coordinated agent teams for complex workflows.", status: "published", date: "2026-08-05", tags: ["agents", "orchestration", "tutorial"], slug: "multi-agent-orchestration", author: "Hermes Engineering" },
];

export const blogMeta = {
  title: "FIELD NOTES",
  description: "Articles, tutorials, and insights from building with Hermes Agent. Security deep-dives, Telegram bots, WhatsApp agents, Docker workflows — as we learn, we share.",
};
