export interface NavLink {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "UNDUNK",
  legalName: "UNDUNK Technologies Private Limited",
  domain: "undunk.com",
  tagline: "Custom Digital Products & Performance Marketing for Growing Brands.",
  description:
    "UNDUNK Technologies Private Limited builds custom digital products (websites, mobile apps, SaaS, AI tools) and runs full-funnel marketing and advertising campaigns for startups, businesses, and enterprises.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://undunk.com",
  availability: "Accepting New Client Projects",
  contact: {
    email: "contact@undunk.com",
    supportEmail: "support@undunk.com",
    whatsappNumber: "15550192834",
    whatsappDisplay: "+1 (555) 019-2834",
    location: "Remote-First • Global Delivery",
    responseTime: "Replies within 24 hours",
  },
  socials: {
    github: "https://github.com/undunk",
    linkedin: "https://linkedin.com/company/undunk",
    x: "https://x.com/undunkhq",
    instagram: "https://instagram.com/undunkhq",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
  ] satisfies NavLink[],
  clientLogos: [
    { name: "FinLedger", sector: "B2B FinTech" },
    { name: "Kinetix Labs", sector: "HealthTech" },
    { name: "SynthDesk", sector: "AI SaaS" },
    { name: "Veloce Supply", sector: "B2B Commerce" },
    { name: "AuraHealth", sector: "Healthcare" },
    { name: "Nordic Gear", sector: "D2C Retail" },
  ],
  heroMetrics: [
    { label: "Projects Shipped", value: "60+", detail: "Web, mobile, SaaS & AI" },
    { label: "Avg. ROAS", value: "3.8x", detail: "Paid & organic funnels" },
    { label: "Client IP Ownership", value: "100%", detail: "Full code & asset rights" },
    { label: "Response Time", value: "<24h", detail: "Direct senior team" },
  ],
  industriesServed: [
    {
      title: "Startups & Founders",
      description: "Rapid MVPs, launch websites, brand identity, and go-to-market ad sprints.",
    },
    {
      title: "D2C & eCommerce Brands",
      description: "High-converting storefronts, Meta/Google shopping ads, and retention funnels.",
    },
    {
      title: "B2B & Enterprise Companies",
      description: "Custom portals, SaaS platforms, LinkedIn demand gen, and technical SEO.",
    },
    {
      title: "Local & Retail Businesses",
      description: "Lead-generation sites, regional digital ads, print/OOH creatives, and local SEO.",
    },
    {
      title: "Product & SaaS Teams",
      description: "Feature engineering, UI/UX redesigns, app-install UA, and conversion optimization.",
    },
    {
      title: "Consumer & Service Brands",
      description: "Social media growth, video storytelling, YouTube ads, and influencer campaigns.",
    },
  ],
  processSteps: [
    {
      step: "01",
      title: "Discover & Strategize",
      duration: "Week 1",
      summary:
        "Audit your business goals, target audience, and competitors to lock scope, KPIs, and channel strategy.",
      deliverables: ["Goals & Scope Brief", "Channel / Tech Audit", "Milestone Roadmap"],
    },
    {
      step: "02",
      title: "Design & Architect",
      duration: "Week 1–2",
      summary:
        "Craft brand systems, ad creatives, and interactive UI/UX prototypes alongside scalable cloud architecture.",
      deliverables: ["UI/UX & Ad Creatives", "System Architecture", "Tracking Blueprint"],
    },
    {
      step: "03",
      title: "Build & Launch",
      duration: "Week 2–6",
      summary:
        "Ship production web/mobile/SaaS builds with QA or roll out live campaigns across Search, Social, Video & OOH.",
      deliverables: ["Production Build / Ads", "Analytics & Attribution", "QA & Handover"],
    },
    {
      step: "04",
      title: "Optimize & Scale",
      duration: "Ongoing",
      summary:
        "Compound results with continuous ROAS tuning, SEO sprints, CRO tests, and dedicated engineering support.",
      deliverables: ["ROAS & Funnel Gains", "SEO Content Scaling", "Feature Retainers"],
    },
  ],
  techStack: [
    { category: "Product Engineering", items: ["Next.js 16", "React 19", "React Native", "TypeScript", "Node.js"] },
    { category: "Cloud & AI Tools", items: ["PostgreSQL", "Stripe / Razorpay", "OpenAI / Gemini", "AWS / Docker", "Vercel Edge"] },
    { category: "Advertising & Media", items: ["Google Search & Display", "Meta & Instagram Ads", "YouTube Video Ads", "LinkedIn B2B Ads", "Print & OOH Media"] },
    { category: "Marketing, SEO & CRO", items: ["Technical SEO", "GA4 & PostHog", "CRO Split Testing", "Influencer Campaigns", "CRM & Email Flows"] },
  ],
};
