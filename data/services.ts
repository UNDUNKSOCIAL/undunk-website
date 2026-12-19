export type ServiceCategory =
  | "All"
  | "Product Development"
  | "Advertising"
  | "Marketing & SEO"
  | "Brand & AI";

export interface ServiceItem {
  slug: string;
  code: string;
  title: string;
  category: Exclude<ServiceCategory, "All">;
  tagline: string;
  description: string;
  deliverables: string[];
  timeline: string;
  engagementModel: string;
  startingLabel: string;
  iconName:
    | "Rocket"
    | "Layers"
    | "TrendingUp"
    | "Search"
    | "Palette"
    | "Bot"
    | "ShoppingBag"
    | "ShieldCheck";
  accent: "indigo" | "cyan" | "emerald" | "violet";
  featured: boolean;
}

export const serviceCategories: ServiceCategory[] = [
  "All",
  "Product Development",
  "Advertising",
  "Marketing & SEO",
  "Brand & AI",
];

export const servicesData: ServiceItem[] = [
  {
    slug: "custom-product-development",
    code: "SRV-01",
    title: "Custom Digital Product Development",
    category: "Product Development",
    tagline:
      "End-to-end websites, web apps, and iOS/Android mobile apps engineered for your company.",
    description:
      "We turn client requirements into fast, secure, production-ready digital products—delivering clean architecture, responsive UI, custom admin panels, and 100% client IP ownership.",
    deliverables: [
      "Product scoping, UX architecture & technical specifications",
      "Production Next.js web apps, portals & cross-platform mobile apps",
      "Secure auth, payment integrations, dashboards & REST/GraphQL APIs",
      "Automated testing, cloud deployment & complete code handover",
    ],
    timeline: "3–6 Weeks for MVP",
    engagementModel: "Fixed-Scope Sprint or Dedicated Squad",
    startingLabel: "Web & Mobile",
    iconName: "Rocket",
    accent: "indigo",
    featured: true,
  },
  {
    slug: "all-types-advertising",
    code: "SRV-02",
    title: "All-Types Advertising & Paid Media",
    category: "Advertising",
    tagline:
      "Google, Meta, YouTube, LinkedIn, app-install, print, and outdoor brand advertising built for ROI.",
    description:
      "UNDUNK Technologies Private Limited plans, executes, and optimizes full-spectrum advertising campaigns for companies, products, and launches across both digital and traditional media formats.",
    deliverables: [
      "Google Search, Display, Shopping & YouTube video advertising",
      "Meta (Facebook/Instagram), LinkedIn B2B & mobile app-install campaigns",
      "Campaign concepts & media creatives for print, OOH & brand promotions",
      "Live attribution dashboards focused on ROAS, leads & CPA",
    ],
    timeline: "Launch in 5–7 Days",
    engagementModel: "Monthly Retainer or Campaign Sprint",
    startingLabel: "360° Ads",
    iconName: "TrendingUp",
    accent: "emerald",
    featured: true,
  },
  {
    slug: "social-influencer-marketing",
    code: "SRV-03",
    title: "Social Media, Influencer & Content Marketing",
    category: "Marketing & SEO",
    tagline:
      "Always-on social media strategy, creator partnerships, and product storytelling that builds trust.",
    description:
      "We grow brand awareness and customer demand through structured social calendars, short-form reels/video direction, influencer collaborations, and email/WhatsApp lifecycle campaigns.",
    deliverables: [
      "Multi-platform social media management & campaign calendars",
      "Influencer sourcing, creator briefs & product promotion rollouts",
      "Short-form video scripts, carousels & launch storytelling kits",
      "Automated email, WhatsApp & CRM retention marketing flows",
    ],
    timeline: "1–2 Weeks Setup + Ongoing",
    engagementModel: "Monthly Marketing Retainer",
    startingLabel: "Full-Funnel",
    iconName: "ShoppingBag",
    accent: "cyan",
    featured: true,
  },
  {
    slug: "saas-enterprise-engineering",
    code: "SRV-04",
    title: "Custom SaaS & Enterprise Platforms",
    category: "Product Development",
    tagline:
      "Multi-tenant B2B SaaS products, client portals & scalable cloud software built for growth.",
    description:
      "From brand-new B2B SaaS products to internal workflow systems and customer portals, we architect reliable software featuring role permissions, subscriptions, analytics, and high availability.",
    deliverables: [
      "Multi-tenant workspace & role-based access architecture (RBAC)",
      "Stripe / Razorpay subscription billing, plans & webhook automation",
      "Executive reporting dashboards, audit logs & API ecosystems",
      "Performance optimization, security hardening & 99.9% uptime setup",
    ],
    timeline: "4–8 Weeks / Monthly",
    engagementModel: "SaaS Build + Ongoing Retainer",
    startingLabel: "SaaS & B2B",
    iconName: "Layers",
    accent: "indigo",
    featured: true,
  },
  {
    slug: "technical-seo-cro",
    code: "SRV-05",
    title: "Technical SEO, Local Search & CRO",
    category: "Marketing & SEO",
    tagline:
      "Compounding organic traffic, regional visibility, and landing pages engineered to convert.",
    description:
      "We pair search-first web engineering with ongoing SEO content sprints and A/B conversion experiments so your company captures high-intent buyers without relying solely on ad spend.",
    deliverables: [
      "Technical SEO audits, schema markup & Core Web Vitals tuning",
      "Local/regional SEO & high-intent service or product landing pages",
      "Authority editorial content strategy & keyword clustering",
      "Funnel analytics, heatmaps & continuous CRO split testing",
    ],
    timeline: "2 Weeks Setup + Ongoing",
    engagementModel: "Monthly Growth Retainer",
    startingLabel: "Organic & CRO",
    iconName: "Search",
    accent: "emerald",
    featured: true,
  },
  {
    slug: "brand-identity-ui-ux",
    code: "SRV-06",
    title: "Brand Identity, Ad Creatives & UI/UX Design",
    category: "Brand & AI",
    tagline:
      "Memorable logos, campaign creative packs, Figma design systems & modern product interfaces.",
    description:
      "Stand out across screens and physical touchpoints with cohesive brand identity guidelines, high-performing advertising creative suites, and sharp user experiences built for conversion.",
    deliverables: [
      "Logo marks, typography, color palettes & brand identity books",
      "Performance ad creative packs for social, display, video & print",
      "High-fidelity Figma UI/UX designs, prototypes & component libraries",
      "Pitch decks, product launch kits & corporate presentation systems",
    ],
    timeline: "1–3 Weeks",
    engagementModel: "Design & Creative Sprint",
    startingLabel: "Brand & UI/UX",
    iconName: "Palette",
    accent: "violet",
    featured: true,
  },
  {
    slug: "ai-workflows-automation",
    code: "SRV-07",
    title: "AI Automation, Chatbots & Lead Systems",
    category: "Brand & AI",
    tagline:
      "Practical AI copilots, smart support assistants & automated lead-to-sales workflows.",
    description:
      "We help client businesses save hours every week by embedding custom AI workflows, automated lead qualification, CRM syncing, and intelligent customer support directly into their operations.",
    deliverables: [
      "Custom website/WhatsApp AI assistants & knowledge-base RAG search",
      "Automated lead capture, scoring & CRM follow-up pipelines",
      "AI-assisted content, reporting & operations workflow integrations",
      "Latency, safety guardrails & ongoing prompt/cost optimization",
    ],
    timeline: "2–4 Weeks",
    engagementModel: "Project or Add-On Sprint",
    startingLabel: "AI & Ops",
    iconName: "Bot",
    accent: "cyan",
    featured: false,
  },
  {
    slug: "cloud-devops-retainers",
    code: "SRV-08",
    title: "Cloud Hosting, Security & Growth Retainers",
    category: "Product Development",
    tagline:
      "Dedicated post-launch maintenance, cloud scaling, CI/CD & continuous feature enhancements.",
    description:
      "Keep your company's websites, mobile apps, and marketing infrastructure fast, secure, and continuously evolving with predictable monthly engineering and support retainers.",
    deliverables: [
      "Vercel, AWS & Docker production deployment & uptime monitoring",
      "Database tuning, CDN caching & Core Web Vitals maintenance",
      "Priority bug fixes, security patches & weekly feature updates",
      "Monthly performance review uniting tech reliability & marketing KPIs",
    ],
    timeline: "Ongoing Monthly",
    engagementModel: "Monthly Retainer",
    startingLabel: "Support & Scale",
    iconName: "ShieldCheck",
    accent: "violet",
    featured: false,
  },
];
