export interface NavLink {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "UNDUNK",
  legalName: "UNDUNK Technologies Private Limited",
  tagline: "Digital Product Development & All-Types Marketing for Ambitious Brands.",
  description:
    "UNDUNK Technologies Private Limited partners with founders, businesses, and enterprises to build custom digital products and run all types of marketing, brand promotion, and advertising campaigns.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://undunk.com",
  availability: "Accepting New Client & Campaign Partnerships",
  contact: {
    email: "hello@undunk.io",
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
    { label: "Contact", href: "/contact" },
  ] satisfies NavLink[],
  heroMetrics: [
    { label: "Client Projects Shipped", value: "60+", detail: "Web, mobile & SaaS builds" },
    { label: "Marketing & Ad Channels", value: "360°", detail: "Digital, video, social & brand" },
    { label: "Avg. Campaign ROAS", value: "3.8x", detail: "Performance-tracked growth" },
    { label: "Client IP Ownership", value: "100%", detail: "Full code & asset handover" },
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
      description: "Full-funnel social media management, video storytelling, and influencer campaigns.",
    },
  ],
  capabilitiesStrip: [
    "Custom Web & Mobile Apps",
    "SaaS & Enterprise Platforms",
    "Digital & Performance Ads",
    "Brand & Offline Advertising",
    "Social Media Marketing",
    "Influencer & Video Campaigns",
    "Technical SEO & CRO",
    "UI/UX & Brand Identity",
    "AI Workflows & Automation",
    "Email & Lifecycle Marketing",
  ],
  processSteps: [
    {
      step: "01",
      title: "Discover & Strategize",
      duration: "Week 1",
      summary:
        "We study your business, audience, and competitors—whether defining a custom digital product roadmap or a full-funnel marketing and advertising plan.",
      deliverables: ["Market & Channel Audit", "Product Spec & Architecture", "Campaign & ROI Roadmap"],
    },
    {
      step: "02",
      title: "Design, Creative & Architect",
      duration: "Week 1–2",
      summary:
        "High-converting brand visuals, ad creatives, and Figma UI/UX systems paired with clean cloud, API, and database architecture.",
      deliverables: ["Ad Creatives & Brand Kit", "Interactive UI/UX Prototype", "Technical Blueprint"],
    },
    {
      step: "03",
      title: "Build & Launch Campaigns",
      duration: "Week 2–5",
      summary:
        "We engineer production web/mobile/SaaS products and launch multi-channel digital, social, video, search, and brand advertising campaigns.",
      deliverables: ["Production Web / App Build", "Live Multi-Channel Ads", "Tracking & QA Setup"],
    },
    {
      step: "04",
      title: "Optimize & Scale Results",
      duration: "Ongoing",
      summary:
        "Continuous ROAS tuning, SEO compounding, CRO testing, and ongoing feature shipping—acting as your dedicated long-term growth and tech partner.",
      deliverables: ["ROAS & Funnel Optimization", "SEO & Content Scaling", "Engineering Retainers"],
    },
  ],
  techStack: [
    { category: "Product Engineering", items: ["Next.js 16", "React 19", "React Native", "TypeScript", "Node.js"] },
    { category: "Cloud & Databases", items: ["PostgreSQL", "Prisma / Drizzle", "Stripe / Razorpay", "AWS / Docker", "Vercel Edge"] },
    { category: "Advertising & Media", items: ["Google Search & Display", "Meta & Instagram Ads", "YouTube Video Ads", "LinkedIn B2B Ads", "App Install UA"] },
    { category: "Marketing, SEO & AI", items: ["Technical SEO", "GA4 & PostHog", "CRO & Landing Pages", "OpenAI / Gemini", "CRM & Email Flows"] },
  ],
};
