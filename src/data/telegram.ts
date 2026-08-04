import { PageContent } from "./schema";

export const telegramPage: PageContent = {
  hero: {
    badge: "TELEGRAM_GATEWAY // ACTIVE",
    title: "TELEGRAM GATEWAY",
    titleHtml: '<span class="text-white">TELEGRAM</span><span class="text-orange-400">GATEWAY</span>',
    description: "Connect Hermes Agent to Telegram in minutes. Full tool access, persistent memory, skill system — all through your Telegram chat interface.",
    descriptionHtml: 'Connect Hermes Agent to Telegram in minutes. Full tool access, persistent memory, skill system — all through your Telegram chat interface.<span class="text-orange-400/60 block mt-2 font-mono text-xs">// Your agent, now in your pocket</span>',
    cta: [
      { label: "INITIALIZE_GATEWAY →", href: "#setup", variant: "primary" },
      { label: "← BACK_TO_AGENTS", href: "/agents", variant: "secondary" },
    ],
    bgImage: "/images/telegram-hero.png",
  },
  sections: [
    {
      label: "01 // SETUP",
      title: "Configure your Telegram bot in 3 steps.",
      titleHtml: 'Configure your Telegram bot in <span class="text-orange-400">3 steps</span>.',
      imageUrl: "/images/hero-bg.png",
      imageAlt: "Telegram bot setup flow",
      imagePosition: "left",
      background: "dark",
      items: [
        { label: "BOTFATHER", title: "Create a Bot", description: "Talk to @BotFather on Telegram, send /newbot, and copy your API token. That is all the infrastructure you need." },
        { label: "CONFIG", title: "Add Token to Hermes", description: "Paste the token into your Hermes config.yaml under the telegram gateway section. No third-party services required." },
        { label: "LAUNCH", title: "Start the Gateway", description: "Run hermes telegram start and your bot goes live. Full agent context, memory, and tools are immediately available." },
      ],
    },
    {
      label: "02 // COMMANDS",
      title: "Built-in slash commands for every surface.",
      titleHtml: 'Built-in <span class="text-orange-400">slash commands</span> for every surface.',
      imageUrl: "/images/limit-frag.png",
      imageAlt: "Telegram slash commands",
      imagePosition: "right",
      background: "wash",
      items: [
        { label: "CHAT", title: "Natural Language Interface", description: "Just message your bot. Hermes responds with full agent reasoning — code, analysis, web searches, file operations — all in real-time." },
        { label: "/SEARCH", title: "Memory Search", description: "Search past conversations across all platforms. Hermes indexes everything with FTS5 and returns relevant context instantly." },
        { label: "/DEPLOY", title: "Deploy Commands", description: "Trigger deployment workflows, run diagnostics, check system status, or execute custom skills — all from Telegram." },
        { label: "/HELP", title: "Command Discovery", description: "List all available commands and skills loaded for your session. The agent adapts to your configured toolset." },
      ],
    },
    {
      label: "03 // WEBHOOKS",
      title: "Real-time webhook integration.",
      titleHtml: 'Real-time <span class="text-orange-400">webhook</span> integration.',
      imageUrl: "/images/security-workspace.png",
      imageAlt: "Webhook architecture",
      imagePosition: "center",
      background: "dark",
      items: [
        { label: "POLLING", title: "Long Polling (Default)", description: "No public URL needed. Hermes uses Telegram's getUpdates API with long polling — ideal for development and local setups." },
        { label: "WEBHOOK", title: "Set Webhook URL", description: "For production, configure a webhook in config.yaml. Hermes handles TLS, retries, and rate limiting automatically." },
        { label: "GROUPS", title: "Group Chat Support", description: "Add your bot to any group. Use @mentions or reply-to patterns. Hermes respects group permissions and can handle multiple users." },
      ],
    },
    {
      label: "04 // SECURITY",
      title: "Same sandbox, same guarantees.",
      titleHtml: 'Same sandbox, <span class="text-orange-400">same guarantees</span>.',
      imageUrl: "/images/security-proof.png",
      imageAlt: "Telegram security model",
      imagePosition: "left",
      background: "wash",
      items: [
        { label: "DOCKER", title: "Container Isolation", description: "Every Telegram command executes inside a dedicated Docker container. Your host system is never exposed to the Telegram network." },
        { label: "SCOPE", title: "Explicit Volume Access", description: "Only the workspace folder you mounted is visible. The agent cannot access .ssh, .env, or any other host files via Telegram." },
        { label: "AUDIT", title: "Full Command Logging", description: "Every Telegram interaction is logged with timestamps, tools used, and output. Full audit trail for every command." },
      ],
    },
    {
      badge: "",
      title: "Your agent, now in your pocket.",
      titleHtml: 'Your agent, now <span class="text-orange-400">in your pocket.</span>',
      description: "Full Hermes capabilities — persistent memory, skill system, Docker sandbox — all accessible from Telegram. Deploy in minutes, manage from anywhere.",
      cta: [{ label: "READ_THE_GUIDE →", href: "https://hermes-agent.nousresearch.com/docs", variant: "primary" }, { label: "← BACK_TO_HOME", href: "/", variant: "secondary" }],
      background: "dark",
    } as never,
  ],
  meta: { title: "HermesLabs — Telegram Gateway", description: "Connect Hermes Agent to Telegram. Full AI agent capabilities through your Telegram chat." },
};