export type WorkCategory = "All" | "Product Builds" | "Marketing & Growth";

export interface CaseStudyItem {
  slug: string;
  code: string;
  title: string;
  client: string;
  category: Exclude<WorkCategory, "All">;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  growthImpact: string;
  results: { label: string; value: string }[];
  servicesUsed: string[];
  techStack: string[];
  accent: "indigo" | "cyan" | "emerald" | "violet";
  featured: boolean;
}

export const workCategories: WorkCategory[] = [
  "All",
  "Product Builds",
  "Marketing & Growth",
];

export const portfolioData: CaseStudyItem[] = [
  {
    slug: "finledger-saas-treasury",
    code: "WRK-01",
    title: "FinLedger — B2B SaaS Treasury & Cashflow Platform",
    client: "FinLedger Technologies",
    category: "Product Builds",
    year: "2026",
    summary:
      "Multi-tenant financial SaaS built from concept to paying B2B teams in 5 weeks.",
    challenge:
      "Needed a secure multi-tenant web product, Stripe billing tiers, and a demo funnel fast.",
    solution:
      "Built the Next.js + PostgreSQL SaaS core with RBAC workspaces, reconciliation dashboards, and outbound launch pages.",
    growthImpact:
      "Converted early beta signups into recurring annual contracts via targeted LinkedIn & Search ads.",
    results: [
      { label: "Time to Launch", value: "5 Weeks" },
      { label: "MRR Growth", value: "$42k MRR" },
      { label: "Trial Conversion", value: "24.8%" },
      { label: "Platform Uptime", value: "99.98%" },
    ],
    servicesUsed: ["Multi-Tenant SaaS", "Brand & UI/UX Design", "Paid Search & Social Ads"],
    techStack: ["Next.js", "PostgreSQL", "Stripe", "LinkedIn Ads"],
    accent: "indigo",
    featured: true,
  },
  {
    slug: "kinetix-growth-product",
    code: "WRK-02",
    title: "Kinetix — App Launch & Performance Growth Engine",
    client: "Kinetix Labs",
    category: "Marketing & Growth",
    year: "2026",
    summary:
      "Rebuilt the web-to-app funnel and scaled paid social & video ads to turn flat acquisition into profit.",
    challenge:
      "High ad spend with steep signup drop-off and broken attribution made scaling unprofitable.",
    solution:
      "Launched a high-converting quiz funnel, weekly Meta/YouTube creative sprints, and lifecycle email retention.",
    growthImpact:
      "Cut cost per paying subscriber by 46% while tripling monthly acquisition volume.",
    results: [
      { label: "Blended ROAS", value: "3.8x" },
      { label: "CAC Reduction", value: "-46%" },
      { label: "App Downloads", value: "120k+" },
      { label: "Funnel CVR", value: "+165%" },
    ],
    servicesUsed: ["Paid Search & Social Ads", "YouTube & Video Ads", "CRO"],
    techStack: ["Meta Ads", "YouTube Ads", "Google Ads", "PostHog"],
    accent: "emerald",
    featured: true,
  },
  {
    slug: "synthdesk-ai-support",
    code: "WRK-03",
    title: "SynthDesk — AI Support Copilot & Organic SEO",
    client: "SynthDesk Inc.",
    category: "Product Builds",
    year: "2026",
    summary:
      "Citation-backed AI triage copilot with Slack/Zendesk sync and programmatic SEO.",
    challenge:
      "Growing SaaS support volume overwhelmed tier-1 agents and slowed engineering teams.",
    solution:
      "Engineered a RAG-indexed AI widget, operator inbox with human handoff, and instant docs ingestion.",
    growthImpact:
      "Reached 180+ paying teams organically through high-intent comparison pages and paid search.",
    results: [
      { label: "Ticket Deflection", value: "68%" },
      { label: "MVP Ship Time", value: "14 Days" },
      { label: "Median Response", value: "0.9s" },
      { label: "Organic Signups", value: "74%" },
    ],
    servicesUsed: ["AI Copilots & Automation", "Custom Websites & Web Apps", "Technical SEO"],
    techStack: ["Next.js", "Gemini API", "Vector Search", "Technical SEO"],
    accent: "cyan",
    featured: true,
  },
  {
    slug: "veloce-b2b-portal",
    code: "WRK-04",
    title: "Veloce — B2B Ordering Portal & SEO Catalog",
    client: "Veloce Supply Co.",
    category: "Product Builds",
    year: "2025",
    summary:
      "Replaced manual spreadsheet ordering with an instant-quote B2B portal and 400+ SEO pages.",
    challenge:
      "Wholesale buyers waited days for quotes while legacy pages missed commercial search rankings.",
    solution:
      "Shipped a custom tier-pricing web app paired with statically generated product spec pages.",
    growthImpact:
      "Made organic search the #1 revenue channel while cutting reorder turnaround 4x.",
    results: [
      { label: "Organic Pipeline", value: "+215%" },
      { label: "Page Load (LCP)", value: "0.6s" },
      { label: "Reorder Speed", value: "4x Faster" },
      { label: "Lighthouse", value: "99/100" },
    ],
    servicesUsed: ["Custom Websites & Web Apps", "Technical SEO & CRO"],
    techStack: ["Next.js", "TypeScript", "Stripe B2B", "GA4"],
    accent: "violet",
    featured: false,
  },
  {
    slug: "aurahealth-booking-saas",
    code: "WRK-05",
    title: "AuraHealth — Clinic Booking & Local Growth",
    client: "AuraHealth Group",
    category: "Marketing & Growth",
    year: "2025",
    summary:
      "Mobile-first patient booking flow paired with local SEO, regional ads, and reminder automation.",
    challenge:
      "High patient no-shows and slow booking widgets reduced capacity across 14 clinics.",
    solution:
      "Redesigned the booking flow with automated reminders, Google Local campaigns, and clinic signage.",
    growthImpact:
      "Increased completed online bookings by 140% while cutting missed appointments in half.",
    results: [
      { label: "Online Bookings", value: "+140%" },
      { label: "No-Show Drop", value: "-52%" },
      { label: "UX Rating", value: "4.9 / 5" },
      { label: "Clinics Live", value: "14" },
    ],
    servicesUsed: ["Local & Social Ads", "Print & OOH Campaigns", "CRO"],
    techStack: ["React", "Google Local Ads", "WhatsApp API", "Print/OOH"],
    accent: "cyan",
    featured: false,
  },
  {
    slug: "nordic-brand-replatform",
    code: "WRK-06",
    title: "Nordic Gear — Storefront Replatform & Paid Social",
    client: "Nordic Outdoor Goods",
    category: "Marketing & Growth",
    year: "2025",
    summary:
      "Modernized brand storytelling, rebuilt the mobile storefront, and scaled seasonal paid campaigns.",
    challenge:
      "Sluggish templates hurt mobile conversion rates and capped profitable ad scaling.",
    solution:
      "Launched a fast editorial storefront paired with influencer reels and Meta/Google shopping ads.",
    growthImpact:
      "Nearly doubled conversion rate and delivered 4.1x blended ROAS within 30 days.",
    results: [
      { label: "Conversion Rate", value: "+190%" },
      { label: "Paid ROAS", value: "4.1x" },
      { label: "Mobile Speed", value: "99/100" },
      { label: "Repeat Orders", value: "+48%" },
    ],
    servicesUsed: ["Brand & UI/UX Design", "Paid Search & Social Ads", "Influencer Marketing"],
    techStack: ["Next.js", "Meta Ads", "Instagram Reels", "Shopify API"],
    accent: "indigo",
    featured: false,
  },
];
