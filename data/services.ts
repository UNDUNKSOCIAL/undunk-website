export type ServiceTrack = "product" | "marketing";

export interface ServiceTrackMeta {
  id: ServiceTrack;
  label: string;
  shortLabel: string;
  description: string;
}

export interface ServiceItem {
  slug: string;
  code: string;
  track: ServiceTrack;
  title: string;
  tagline: string;
  deliverables: string[];
  idealClient: string;
  timeline: string;
  needParam: "website-app" | "saas" | "paid-ads" | "full-growth";
  iconName:
    | "Globe"
    | "Smartphone"
    | "Layers"
    | "Bot"
    | "Palette"
    | "TrendingUp"
    | "Video"
    | "Megaphone"
    | "Search"
    | "Printer";
  accent: "indigo" | "cyan" | "emerald" | "violet";
}

export const serviceTracks: ServiceTrackMeta[] = [
  {
    id: "product",
    label: "Digital Product Development",
    shortLabel: "Digital Products",
    description:
      "End-to-end engineering for websites, mobile apps, SaaS platforms, AI tools, and UI/UX systems with 100% client IP ownership.",
  },
  {
    id: "marketing",
    label: "Marketing & Advertising",
    shortLabel: "Marketing & Ads",
    description:
      "Full-funnel performance marketing, video & social campaigns, SEO, and print/OOH advertising engineered for measurable ROI.",
  },
];

export const servicesData: ServiceItem[] = [
  // Track 1: Digital Product Development
  {
    slug: "custom-websites-web-apps",
    code: "DEV-01",
    track: "product",
    title: "Custom Websites & Web Apps",
    tagline:
      "High-speed corporate sites, eCommerce storefronts, customer portals, and interactive web applications.",
    deliverables: [
      "Next.js & TypeScript architecture built for speed & SEO",
      "Admin dashboards, CMS setup & third-party API integrations",
      "Responsive mobile-first UI & analytics tracking",
    ],
    idealClient: "Startups, SMBs & Enterprises",
    timeline: "2–5 weeks",
    needParam: "website-app",
    iconName: "Globe",
    accent: "indigo",
  },
  {
    slug: "ios-android-apps",
    code: "DEV-02",
    track: "product",
    title: "iOS & Android Apps",
    tagline:
      "Native-feel cross-platform mobile apps engineered for smooth UX, real-time sync, and app store scale.",
    deliverables: [
      "React Native / Expo iOS & Android production builds",
      "Auth, push notifications, payments & offline resilience",
      "App Store & Google Play publishing support",
    ],
    idealClient: "Consumer, D2C & Service Brands",
    timeline: "4–8 weeks",
    needParam: "website-app",
    iconName: "Smartphone",
    accent: "cyan",
  },
  {
    slug: "multi-tenant-saas",
    code: "DEV-03",
    track: "product",
    title: "Multi-Tenant SaaS Platforms",
    tagline:
      "Production B2B SaaS cores with workspaces, role permissions, billing, and executive reporting.",
    deliverables: [
      "Multi-tenant RBAC workspaces & secure PostgreSQL schema",
      "Stripe / Razorpay subscriptions, metering & webhooks",
      "Customer self-serve portal & live observability",
    ],
    idealClient: "B2B Founders & Software Teams",
    timeline: "3–6 weeks for MVP",
    needParam: "saas",
    iconName: "Layers",
    accent: "indigo",
  },
  {
    slug: "ai-copilots-automation",
    code: "DEV-04",
    track: "product",
    title: "AI Copilots & Automation",
    tagline:
      "Practical AI assistants, RAG knowledge bases, and automated lead-to-operations workflows.",
    deliverables: [
      "Custom chat copilots & document RAG search pipelines",
      "Automated lead capture, CRM syncing & ticket triage",
      "Prompt guardrails, latency tuning & cost controls",
    ],
    idealClient: "Ops-Heavy & SaaS Companies",
    timeline: "2–4 weeks",
    needParam: "saas",
    iconName: "Bot",
    accent: "cyan",
  },
  {
    slug: "brand-ui-ux-design",
    code: "DEV-05",
    track: "product",
    title: "Brand & UI/UX Design",
    tagline:
      "Cohesive brand identities, scalable Figma design systems, and conversion-focused product interfaces.",
    deliverables: [
      "Logos, typography, color systems & brand guidelines",
      "Interactive Figma prototypes & component token kits",
      "Pitch decks, launch kits & marketing design assets",
    ],
    idealClient: "New Launches & Redesigns",
    timeline: "1–3 weeks",
    needParam: "website-app",
    iconName: "Palette",
    accent: "violet",
  },

  // Track 2: Marketing & Advertising
  {
    slug: "paid-search-social-ads",
    code: "MKT-01",
    track: "marketing",
    title: "Paid Search & Social Ads",
    tagline:
      "ROI-tracked acquisition across Google Search, Display, Shopping, Meta (Facebook/Instagram) & LinkedIn.",
    deliverables: [
      "Account architecture, audience targeting & bid strategy",
      "High-converting ad copy, static creatives & A/B testing",
      "Revenue & CPA attribution dashboards (GA4 / Pixel)",
    ],
    idealClient: "D2C, Lead-Gen & Growth Teams",
    timeline: "5–7 days for ad launch",
    needParam: "paid-ads",
    iconName: "TrendingUp",
    accent: "emerald",
  },
  {
    slug: "youtube-video-ads",
    code: "MKT-02",
    track: "marketing",
    title: "YouTube & Video Ads",
    tagline:
      "Scroll-stopping video hooks, skippable/shorts campaigns, and retargeting sequences that convert.",
    deliverables: [
      "Creative storyboards, hooks & short-form cutdowns",
      "YouTube In-Stream, Shorts & Demand Gen targeting",
      "View-through conversion & retargeting funnel setup",
    ],
    idealClient: "Brand Launches & eCommerce",
    timeline: "7–10 days",
    needParam: "paid-ads",
    iconName: "Video",
    accent: "cyan",
  },
  {
    slug: "social-media-influencer",
    code: "MKT-03",
    track: "marketing",
    title: "Social Media & Influencer Marketing",
    tagline:
      "Always-on social channels, creator collaborations, and authentic product storytelling that drives demand.",
    deliverables: [
      "Monthly content calendars, reels direction & community ops",
      "Creator vetting, outreach briefs & campaign management",
      "Engagement, reach & referral conversion reporting",
    ],
    idealClient: "Consumer, Retail & Lifestyle Brands",
    timeline: "1–2 weeks setup",
    needParam: "paid-ads",
    iconName: "Megaphone",
    accent: "violet",
  },
  {
    slug: "technical-seo-cro",
    code: "MKT-04",
    track: "marketing",
    title: "Technical SEO & CRO",
    tagline:
      "Compounding organic search rankings, local SEO, and landing page optimization to cut paid CAC.",
    deliverables: [
      "Core Web Vitals, schema markup & technical SEO audits",
      "Keyword clustering & high-intent solution landing pages",
      "Heatmaps, funnel analysis & A/B conversion testing",
    ],
    idealClient: "B2B, SaaS & Content Brands",
    timeline: "2 weeks setup + ongoing",
    needParam: "paid-ads",
    iconName: "Search",
    accent: "emerald",
  },
  {
    slug: "print-ooh-campaigns",
    code: "MKT-05",
    track: "marketing",
    title: "Print & OOH Brand Campaigns",
    tagline:
      "Integrated outdoor billboards, transit, retail signage, print ads, and QR-tracked offline-to-digital drives.",
    deliverables: [
      "Billboard, hoardings, print & retail display creative suites",
      "Coordinated regional messaging synced with digital ads",
      "QR/UTM tracking landing pages to measure offline response",
    ],
    idealClient: "Regional, Retail & Enterprise Brands",
    timeline: "1–2 weeks creative rollout",
    needParam: "paid-ads",
    iconName: "Printer",
    accent: "indigo",
  },
];
