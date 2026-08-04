// Navigation schema — data-driven, OpenAPI-ready, Strapi-compatible
// To move to a CMS: replace this file with an API call returning the same shape

export interface NavItem {
  label: string;
  href: string;
  /** Optional chapter links for pages with scroll sections */
  children?: NavItem[];
  /** External link or CTA variant */
  variant?: "link" | "primary" | "secondary";
  /** OpenAPI / CMS metadata */
  meta?: {
    description?: string;
    icon?: string;
    order?: number;
    /** Groups for CMS categorisation */
    group?: "main" | "footer" | "hidden";
  };
}

export interface SiteConfig {
  brand: {
    name: string;
    suffix: string;
    version: string;
    href: string;
  };
  navigation: NavItem[];
  footer: {
    groups: {
      label: string;
      items: NavItem[];
    }[];
    social?: { label: string; href: string }[];
  };
}

const siteConfig: SiteConfig = {
  brand: {
    name: "Hermes",
    suffix: "Labs",
    version: "v3.0.0",
    href: "/",
  },
  navigation: [
    {
      label: "HOME",
      href: "/",
      children: [
        { label: "LIMIT", href: "/#limit", meta: { group: "main" } },
        { label: "BREAK", href: "/#breakthrough", meta: { group: "main" } },
        { label: "ARCH", href: "/#architecture", meta: { group: "main" } },
        { label: "OPS", href: "/#operational", meta: { group: "main" } },
        { label: "JOIN", href: "/#join", meta: { group: "main" } },
      ],
    },
    { label: "SECURITY", href: "/security" },
    { label: "BLOG", href: "/blog" },
    { label: "AGENTS", href: "/agents" },
    { label: "TELEGRAM", href: "/telegram" },
    { label: "JOIN_PROTOCOL", href: "/#join", variant: "primary" },
  ],
  footer: {
    groups: [
      {
        label: "PAGES",
        items: [
          { label: "HOME", href: "/" },
          { label: "SECURITY", href: "/security" },
          { label: "BLOG", href: "/blog" },
          { label: "AGENTS", href: "/agents" },
          { label: "TELEGRAM", href: "/telegram" },
        ],
      },
      {
        label: "ON THIS PAGE",
        items: [
          { label: "BOOT_SEQUENCE", href: "/#hero" },
          { label: "THE_LIMIT", href: "/#limit" },
          { label: "THE_BREAKTHROUGH", href: "/#breakthrough" },
          { label: "ARCHITECTURE", href: "/#architecture" },
          { label: "OPERATIONAL", href: "/#operational" },
          { label: "JOIN_PROTOCOL", href: "/#join" },
        ],
      },
      {
        label: "EXTERNAL",
        items: [
          { label: "DOCUMENTATION", href: "https://hermes-agent.nousresearch.com/docs" },
          { label: "GITHUB", href: "https://github.com/NousResearch/hermes-agent" },
          { label: "NOUS_RESEARCH", href: "https://nousresearch.com" },
        ],
      },
    ],
  },
};

export function getSiteConfig(): SiteConfig {
  return siteConfig;
}

export function getNavLinks(): NavItem[] {
  return siteConfig.navigation;
}
