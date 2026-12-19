export type WorkCategory =
  | "All"
  | "Product Build"
  | "SaaS Platform"
  | "Marketing & Growth"
  | "UI/UX & AI";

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
  "Product Build",
  "SaaS Platform",
  "Marketing & Growth",
  "UI/UX & AI",
];

export const portfolioData: CaseStudyItem[] = [
  {
    slug: "finledger-saas-treasury",
    code: "WRK-01",
    title: "FinLedger — B2B SaaS Treasury & Cashflow Platform",
    client: "FinLedger Technologies (Client Build)",
    category: "SaaS Platform",
    year: "2026",
    summary:
      "Architected, designed, and launched a multi-tenant financial SaaS product from scratch—taking the founder from concept to paying B2B teams in 5 weeks.",
    challenge:
      "The client had domain expertise in SMB treasury ops but needed a secure multi-tenant web product, Stripe billing tiers, and an outbound launch funnel fast.",
    solution:
      "UNDUNK built the full Next.js + PostgreSQL SaaS core with role-based permissions, bank-feed reconciliation dashboards, and an automated demo-booking funnel.",
    growthImpact:
      "Combined product launch with targeted LinkedIn and Search campaigns, converting early beta signups into recurring annual contracts.",
    results: [
      { label: "Time to Launch", value: "5 Weeks" },
      { label: "MRR Growth", value: "$42k MRR" },
      { label: "Trial Conversion", value: "24.8%" },
      { label: "Platform Uptime", value: "99.98%" },
    ],
    servicesUsed: ["SaaS Engineering", "UI/UX Product Design", "GTM Launch Marketing"],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Tailwind CSS"],
    accent: "indigo",
    featured: true,
  },
  {
    slug: "kinetix-growth-product",
    code: "WRK-02",
    title: "Kinetix — Consumer App Launch & Performance Growth Engine",
    client: "Kinetix Labs (Product + Marketing)",
    category: "Marketing & Growth",
    year: "2026",
    summary:
      "Rebuilt the web onboarding funnel and scaled paid acquisition + lifecycle marketing to turn a flatlining fitness product into a category leader.",
    challenge:
      "High ad spend with steep signup drop-off and fragmented attribution made scaling user acquisition unprofitable.",
    solution:
      "Redesigned the web-to-app quiz funnel, launched rapid creative testing sprints across Meta and TikTok, and implemented cohort retention email automation.",
    growthImpact:
      "Cut cost per paying subscriber by 46% while tripling monthly recurring acquisition volume.",
    results: [
      { label: "Blended ROAS", value: "3.8x" },
      { label: "CAC Reduction", value: "-46%" },
      { label: "App Downloads", value: "120k+" },
      { label: "Funnel CVR", value: "+165%" },
    ],
    servicesUsed: ["Performance Marketing", "CRO Landing Pages", "Analytics Setup"],
    techStack: ["Next.js", "Meta Ads", "Google Ads", "PostHog", "Customer.io"],
    accent: "emerald",
    featured: true,
  },
  {
    slug: "synthdesk-ai-support",
    code: "WRK-03",
    title: "SynthDesk — AI Support Copilot & Growth Launch",
    client: "SynthDesk Inc. (Client Build)",
    category: "UI/UX & AI",
    year: "2026",
    summary:
      "Built and launched an AI-powered support triage platform for a B2B client using RAG knowledge indexing, Slack/Zendesk integration, and organic SEO.",
    challenge:
      "The client's growing SaaS customer base faced slow tier-1 onboarding responses that strained support and engineering bandwidth.",
    solution:
      "Engineered a clean citation-backed AI widget and operator inbox with confidence scoring, human handoff, and instant docs ingestion.",
    growthImpact:
      "Paired launch with product-led SEO comparison pages and targeted paid search campaigns, reaching 180+ paying teams.",
    results: [
      { label: "Ticket Deflection", value: "68%" },
      { label: "MVP Ship Time", value: "14 Days" },
      { label: "Median Response", value: "0.9s" },
      { label: "Organic Signups", value: "74%" },
    ],
    servicesUsed: ["Client Product Build", "AI & RAG Engineering", "Technical SEO"],
    techStack: ["Next.js", "Gemini API", "Vector Search", "Tailwind CSS", "Vercel"],
    accent: "cyan",
    featured: true,
  },
  {
    slug: "veloce-b2b-portal",
    code: "WRK-04",
    title: "Veloce — Headless B2B Ordering & SEO Platform",
    client: "Veloce Supply Co.",
    category: "Product Build",
    year: "2025",
    summary:
      "Replaced a legacy spreadsheet ordering workflow with a custom B2B customer portal and programmatic SEO catalog.",
    challenge:
      "Wholesale buyers waited days for custom quotes, and the old site ranked poorly on commercial search terms.",
    solution:
      "Built an instant tier-pricing B2B web product paired with 400+ statically generated spec pages for organic discovery.",
    growthImpact:
      "Turned organic search into the #1 revenue channel while eliminating manual quote backlogs.",
    results: [
      { label: "Organic Pipeline", value: "+215%" },
      { label: "Page Load (LCP)", value: "0.6s" },
      { label: "Reorder Speed", value: "4x Faster" },
      { label: "Lighthouse", value: "99/100" },
    ],
    servicesUsed: ["Custom Product Building", "Headless Commerce", "Technical SEO"],
    techStack: ["Next.js", "TypeScript", "Stripe B2B", "Tailwind CSS"],
    accent: "violet",
    featured: false,
  },
  {
    slug: "aurahealth-booking-saas",
    code: "WRK-05",
    title: "AuraHealth — Clinic Booking & Patient Portal SaaS",
    client: "AuraHealth Group",
    category: "Product Build",
    year: "2025",
    summary:
      "Unified multi-location clinic scheduling, automated reminders, and digital intake forms into one sleek web product.",
    challenge:
      "High patient no-show rates and clunky third-party booking widgets hurt clinic capacity and user trust.",
    solution:
      "Designed a calm, mobile-first booking flow with automated SMS/WhatsApp reminders and local search optimization.",
    growthImpact:
      "Increased completed online bookings and improved patient retention across 14 partner clinics.",
    results: [
      { label: "Online Bookings", value: "+140%" },
      { label: "No-Show Drop", value: "-52%" },
      { label: "UX Rating", value: "4.9 / 5" },
      { label: "Clinics Live", value: "14" },
    ],
    servicesUsed: ["Product Design", "Full-Stack Engineering", "Local SEO & Growth"],
    techStack: ["React", "Next.js", "Node.js", "PostgreSQL", "Tailwind CSS"],
    accent: "cyan",
    featured: false,
  },
  {
    slug: "nordic-brand-replatform",
    code: "WRK-06",
    title: "Nordic Gear — Flagship Brand Replatform & Paid Growth",
    client: "Nordic Outdoor Goods",
    category: "Marketing & Growth",
    year: "2025",
    summary:
      "Modernized brand storytelling, built an ultra-fast Next.js showcase storefront, and scaled profitable seasonal campaigns.",
    challenge:
      "Outdated storefront templates produced sluggish mobile speeds and weak conversion rates on paid social traffic.",
    solution:
      "Crafted a high-contrast editorial storefront with interactive product spec comparisons and high-velocity ad creative.",
    growthImpact:
      "Doubled storefront conversion rate within 30 days of launch.",
    results: [
      { label: "Conversion Rate", value: "+190%" },
      { label: "Mobile Speed", value: "99/100" },
      { label: "Repeat Orders", value: "+48%" },
      { label: "Paid ROAS", value: "4.1x" },
    ],
    servicesUsed: ["Brand & UI Design", "Web Engineering", "Paid Social Growth"],
    techStack: ["Next.js", "Tailwind CSS", "Framer Motion", "Shopify Storefront API"],
    accent: "indigo",
    featured: false,
  },
];
