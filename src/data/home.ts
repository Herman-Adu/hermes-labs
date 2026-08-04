import { PageContent, StatData, TestimonialData, FeatureData } from "./schema";

export const homeStats: StatData[] = [
  { value: "5m", label: "Avg context limit", color: "orange" },
  { value: "87%", label: "Sessions lose context", color: "orange" },
  { value: "0", label: "With Hermes memory", color: "green" },
  { value: "∞", label: "Session persistence", color: "orange" },
];

export const homeTestimonials: TestimonialData[] = [
  { operator: "DEV_01", handle: "@teknium", text: "Hermes learned my coding patterns after 3 sessions. It stops me from making the same mistakes twice. The skill system is the killer feature.", role: "Lead, Nous Research" },
  { operator: "INFRA_42", handle: "@docker_captain", text: "We run 12 Hermes agents in parallel on our CI pipeline. Different skills, memory, tools. Zero conflicts.", role: "DevOps Engineer" },
  { operator: "PROD_07", handle: "@telegram_dev", text: "Connected Hermes to our Telegram group. Now it triages bugs, deploys fixes, and writes release notes autonomously.", role: "Indie Hacker" },
];

export const homeFeatures: FeatureData[] = [
  { layer: "LAYER 01", label: "PLATFORM GATEWAY", sub: "20+ platforms" },
  { layer: "LAYER 02", label: "SKILL ENGINE", sub: "47+ procedural skills" },
  { layer: "LAYER 03", label: "MEMORY LAYER", sub: "FTS5 full-text search" },
  { layer: "LAYER 04", label: "TOOL RUNTIME", sub: "42 available tools" },
  { layer: "LAYER 05", label: "SANDBOX", sub: "Docker isolated" },
  { layer: "LAYER 06", label: "MODEL LAYER", sub: "Provider-agnostic" },
];

export const homePage: PageContent = {
  hero: {
    badge: "SYSTEM STATUS: OPERATIONAL // v3.0.0",
    title: "HERMESLABS",
    titleHtml: '<span class="text-white">HERMES</span><span class="text-orange-400">LABS</span>',
    description: "An open-source autonomous agent framework by Nous Research. Persistent memory. Cross-platform gateway. Skill system. The agent that improves itself.",
    descriptionHtml: 'An open-source autonomous agent framework by Nous Research. Persistent memory. Cross-platform gateway. Skill system.<span class="text-orange-400/60 block mt-1 font-mono text-xs">// The agent that improves itself</span>',
    bgImage: "/images/hero-bg.png",
    cta: [
      { label: "INITIALIZE_PROTOCOL →", href: "#join", variant: "primary" },
      { label: "READ_THE_MANIFEST", href: "#breakthrough", variant: "secondary" },
    ],
  },
  sections: [
    { label: "", title: "", imageUrl: "", imageAlt: "", imagePosition: "left", background: "dark", items: [] }, // Limit — special render
    { label: "", title: "", imageUrl: "", imageAlt: "", imagePosition: "left", background: "wash", items: [] }, // Breakthrough — special render
    { label: "", title: "", imageUrl: "", imageAlt: "", imagePosition: "left", background: "dark", items: [] }, // Architecture — special render
    { label: "", title: "", imageUrl: "", imageAlt: "", imagePosition: "left", background: "wash", items: [] }, // Ops — special render
    { label: "", title: "", imageUrl: "", imageAlt: "", imagePosition: "left", background: "dark", items: [] }, // Join — special render
    {
      badge: "",
      title: "Your security is non-negotiable.",
      titleHtml: 'Your security is <span class="text-orange-400">non-negotiable.</span>',
      description: "Every Hermes session runs with the same guarantees. No exceptions. No opt-out. The sandbox is not a feature — it is the foundation.",
      cta: [{ label: "← BACK_TO_HOME", href: "/", variant: "primary" }],
      background: "dark",
    } as never,
  ],
  meta: { title: "HermesLabs — Autonomous Agent Framework", description: "Open-source autonomous AI agent framework by Nous Research." },
};
