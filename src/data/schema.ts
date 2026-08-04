// ============================================================
// Site Content Schema — OpenAPI-ready, Strapi-compatible
// Replace these data files with API calls to move to a CMS
// ============================================================

export interface HeroContent {
  badge: string;
  title: string;
  titleHtml?: string; // JSX-safe HTML for colored spans
  description: string;
  descriptionHtml?: string;
  bgImage?: string;
  cta: { label: string; href: string; variant?: "primary" | "secondary" | "ghost" }[];
}

export interface ScrollytellingItem {
  label: string;
  title: string;
  description: string;
}

export interface ScrollytellingSection {
  label: string;
  title: string;
  titleHtml?: string;
  imageUrl: string;
  imageAlt: string;
  imagePosition: "left" | "right" | "center";
  items: ScrollytellingItem[];
  /** "wash" | "dark" — controls the orange glow background */
  background: "wash" | "dark";
}

export interface StatData {
  value: string;
  label: string;
  color?: "orange" | "green";
}

export interface TestimonialData {
  operator: string;
  handle: string;
  text: string;
  role: string;
}

export interface FeatureData {
  layer: string;
  label: string;
  sub: string;
}

export interface CtaSection {
  badge?: string;
  title: string;
  titleHtml?: string;
  description: string;
  cta: { label: string; href: string; variant?: "primary" | "secondary" }[];
  background: "wash" | "dark";
}

export interface PageContent {
  hero: HeroContent;
  sections: (ScrollytellingSection | CtaSection)[];
  meta: {
    title: string;
    description: string;
  };
}
