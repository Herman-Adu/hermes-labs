import { PageContent } from "./schema";

export const securityPage: PageContent = {
  hero: {
    badge: "SECURITY_PROTOCOL // ACTIVE",
    title: "SANDBOXED.BY.DESIGN",
    titleHtml: '<span class="text-white">SANDBOXED</span><span class="text-orange-400">.BY.DESIGN</span>',
    description: "Every terminal command runs inside an isolated Docker container. Your host system stays clean. Your profile stays private. Your credentials stay yours. The agent has zero access beyond what you explicitly allow.",
    descriptionHtml: 'Every terminal command runs inside an isolated Docker container. Your host system stays clean. Your profile stays private. Your credentials stay yours.<span class="text-orange-400/60 block mt-2 font-mono text-xs">// The agent has zero access beyond what you explicitly allow</span>',
    cta: [
      { label: "EXPLORE_THE_PROTOCOL →", href: "#problem", variant: "primary" },
      { label: "← BACK_TO_HOME", href: "/", variant: "secondary" },
    ],
    bgImage: "/images/security-shield.png",
  },
  sections: [
    {
      label: "01 // THE_PROBLEM", title: "Most agents have unrestricted access to your system.",
      titleHtml: 'Most agents have <span class="text-orange-400">unrestricted access</span> to your system.',
      imageUrl: "/images/security-shield.png", imageAlt: "Security shield concept", imagePosition: "left", background: "dark",
      items: [
        { label: "ROOT_ACCESS", title: "Unrestricted Shell", description: "Standard AI coding agents run with the same permissions as your terminal. They can read, write, and execute anything your user can — including your SSH keys, .env files, and personal documents." },
        { label: "DATA_LEAK", title: "Accidental Exposure", description: "A single command could delete your entire home directory. Or worse, a model might inadvertently include your API keys in context." },
        { label: "NO_AUDIT", title: "Zero Accountability", description: "When agents roam freely, there is no record of what files they accessed, what commands they ran, or what data left your machine." },
      ],
    },
    {
      label: "02 // THE_SOLUTION", title: "Every Hermes agent operates inside a Docker sandbox.",
      titleHtml: 'Every Hermes agent operates inside a <span class="text-orange-400">Docker sandbox</span>.',
      imageUrl: "/images/security-workspace.png", imageAlt: "Docker isolation", imagePosition: "right", background: "dark",
      items: [
        { label: "CONTAINER", title: "Hardened Runtime", description: "Hermes creates a dedicated Docker container for every terminal session. Dropped capabilities, no privilege escalation — your host never sees the agent commands." },
        { label: "MOUNT_SCOPE", title: "Explicit Volume Access", description: "Only the folders you explicitly mount are visible inside the container. Your Documents, Desktop, Downloads, .ssh, and .gitconfig are invisible." },
        { label: "IMMUTABLE", title: "Read-Only Skills Layer", description: "Skills and caches are mounted read-only. The agent can load its instruction manuals, but it cannot write to your AppData or modify its own configuration." },
      ],
    },
    {
      label: "03 // WORKSPACE", title: "Only what you allow is visible.",
      titleHtml: 'Only what you allow is <span class="text-orange-400">visible</span>.',
      imageUrl: "/images/security-credentials.png", imageAlt: "Credential safety", imagePosition: "left", background: "wash",
      items: [
        { label: "PROJECT_PATTERN", title: "The /project Mount", description: "Instead of mounting your entire C: drive, we mount only your workspace folder to /project. The agent operates exclusively within this boundary." },
        { label: "ENV_CONTROL", title: "Selective Environment", description: "API keys go in .env.local, not in commands. The container forwards only the variables you specify. Your personal tokens stay on your host." },
        { label: "NO_ESCAPE", title: "Container Termination", description: "When the session ends, the container is destroyed. No orphan processes, no lingering daemons. Every new session starts from a clean slate." },
      ],
    },
    {
      label: "04 // THE_PROOF", title: "Verify it yourself. No trust required.",
      titleHtml: 'Verify it yourself. <span class="text-orange-400">No trust required.</span>',
      imageUrl: "/images/security-proof.png", imageAlt: "Mount verification terminal", imagePosition: "center", background: "dark",
      items: [
        { label: "MOUNTINFO", title: "Check What is Mounted", description: "Run grep /project /proc/self/mountinfo to see exactly which host folder is accessible inside the container." },
        { label: "STAT_CHECK", title: "Verify Inode Isolation", description: "Compare stat -c %i %n /workspace against your host path. Different inodes = different directories = host filesystem not exposed." },
        { label: "AUDIT_LOG", title: "Every Command Logged", description: "Hermes logs every terminal command executed. You can review the full history of what was done and accessed." },
        { label: "CREDENTIALS", title: "API Key Protection", description: "All credentials stay in .env.local on your host — never transmitted into the agent context window or stored in session history." },
      ],
    },
    {
      badge: "",
      title: "Your security is non-negotiable.",
      titleHtml: 'Your security is <span class="text-orange-400">non-negotiable.</span>',
      description: "Every Hermes session runs with the same guarantees. The sandbox is not a feature — it is the foundation.",
      cta: [{ label: "← BACK_TO_HOME", href: "/", variant: "primary" }],
      background: "dark",
    } as never,
  ],
  meta: { title: "HermesLabs — Security Protocol", description: "Docker sandbox security, workspace isolation, and credential protection for AI agents." },
};
