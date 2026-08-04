import { PageContent } from "./schema";

export const agentsPage: PageContent = {
  hero: {
    badge: "AGENTS // DEPLOY_AUTONOMY",
    title: "AUTONOMOUS AGENTS",
    titleHtml: '<span class="text-white">AUTONOMOUS</span><span class="text-orange-400">AGENTS</span>',
    description: "Deploy, orchestrate, and scale AI agents across every surface. Telegram, WhatsApp, Discord, CLI — one framework, infinite potential. Coming soon: real tutorials and deployment guides.",
    descriptionHtml: 'Deploy, orchestrate, and scale AI agents across every surface. Telegram, WhatsApp, Discord, CLI — one framework, infinite potential.<span class="text-orange-400/60 block mt-2 font-mono text-xs">// Coming soon: real tutorials and deployment guides</span>',
    bgImage: "/images/agents-hero.png",
    cta: [{ label: "← BACK_TO_HOME", href: "/", variant: "secondary" }],
  },
  sections: [
    {
      label: "01 // TELEGRAM", title: "Connect Hermes to Telegram in minutes.",
      titleHtml: 'Connect Hermes to <span class="text-orange-400">Telegram</span> in minutes.',
      imageUrl: "/images/hero-bg.png", imageAlt: "Telegram integration", imagePosition: "left", background: "dark",
      items: [
        { label: "GATEWAY", title: "Seamless Integration", description: "Hermes connects to Telegram as a bot. Full tool access, persistent memory, and skill loading — all through your chat interface." },
        { label: "COMMANDS", title: "Slash Commands Ready", description: "Configure custom commands, inline queries, and group chat support. Your agent handles conversations across channels." },
        { label: "SECURITY", title: "Same Sandbox", description: "Every Telegram command runs inside the same Docker sandbox. No special permissions, no extra attack surface." },
      ],
    },
    {
      label: "02 // WHATSAPP", title: "Extend your agent to WhatsApp.",
      titleHtml: 'Extend your agent to <span class="text-orange-400">WhatsApp</span>.',
      imageUrl: "/images/limit-frag.png", imageAlt: "WhatsApp integration", imagePosition: "right", background: "wash",
      items: [
        { label: "BUSINESS_API", title: "WhatsApp Business Integration", description: "Connect via the WhatsApp Business API. Your agent can send and receive messages, handle media, and manage conversations." },
        { label: "AUTOMATION", title: "Automated Workflows", description: "Trigger agent actions from WhatsApp messages. Deploy code, check status, run diagnostics — all from your phone." },
        { label: "COMING_SOON", title: "Tutorial In Progress", description: "Full deployment guide and best practices coming as we build and test the integration ourselves." },
      ],
    },
    {
      label: "03 // ORCHESTRATION", title: "Run multiple agents, coordinated.",
      titleHtml: 'Run <span class="text-orange-400">multiple agents</span>, coordinated.',
      imageUrl: "/images/breakthrough-tree.png", imageAlt: "Multi-agent orchestration", imagePosition: "center", background: "dark",
      items: [
        { label: "SPAWN", title: "Agent Spawning", description: "Spin up independent agent processes with isolated contexts, separate sessions, and dedicated tool access." },
        { label: "COORDINATE", title: "Multi-Agent Workflows", description: "Delegate tasks across agents. One agent researches, another builds, a third reviews — all working in parallel." },
        { label: "MONITOR", title: "Full Visibility", description: "Every agent session is logged and auditable. See what each agent did, when, and with what tools." },
        { label: "SCALE", title: "Horizontal Scaling", description: "Add agents as your needs grow. Each runs in its own container with its own skills, memory, and configuration." },
      ],
    },
    {
      badge: "",
      title: "This is just the beginning.",
      titleHtml: 'This is just the <span class="text-orange-400">beginning.</span>',
      description: "Telegram, WhatsApp, multi-agent orchestration — all running through the same secure Hermes framework. We are building the tutorials as we build the integrations.",
      cta: [{ label: "← BACK_TO_HOME", href: "/", variant: "primary" }],
      background: "dark",
    } as never,
  ],
  meta: { title: "HermesLabs — Autonomous Agents", description: "Deploy AI agents on Telegram, WhatsApp, and more with the Hermes framework." },
};
