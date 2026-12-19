export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  metric: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const testimonialsData: TestimonialItem[] = [
  {
    quote:
      "UNDUNK didn't just write code—they helped shape our SaaS roadmap, delivered our multi-tenant MVP in 5 weeks, and ran the launch ads that brought in our first 40 B2B customers.",
    author: "Daniel Mercer",
    role: "Founder & CEO",
    company: "FinLedger Technologies",
    metric: "$42k MRR in 5 months",
  },
  {
    quote:
      "Most agencies stop once a website goes live. Having one partner own both our digital product funnel and multi-channel advertising tripled our ROAS while cutting CAC nearly in half.",
    author: "Elena Vance",
    role: "Head of Growth",
    company: "Kinetix Labs",
    metric: "3.8x Blended ROAS",
  },
  {
    quote:
      "From brand redesign and custom B2B portal engineering to SEO and paid campaigns, UNDUNK Technologies Private Limited operates like an extension of our leadership team.",
    author: "Arjun Nair",
    role: "Co-Founder",
    company: "Veloce Supply Co.",
    metric: "+215% Organic Pipeline",
  },
];

export const faqData: FaqItem[] = [
  {
    question: "What does UNDUNK Technologies Private Limited do?",
    answer:
      "UNDUNK Technologies Private Limited is a full-service digital product development, marketing, and advertising company operating under the undunk brand. We design and build custom websites, mobile apps, and SaaS platforms for clients—and manage all types of digital, social, video, search, SEO, and brand advertising campaigns to grow their businesses and products.",
  },
  {
    question: "Who owns the source code, brand assets, and ad accounts?",
    answer:
      "You own 100% of your custom source code, domains, brand creatives, cloud infrastructure, and advertising accounts. We deliver cleanly in version-controlled repositories with full documentation and transparent reporting.",
  },
  {
    question: "What types of marketing and advertising do you provide?",
    answer:
      "We run every major advertising and marketing channel—Google Search, Display, Shopping & YouTube video ads, Meta & Instagram, LinkedIn B2B lead generation, mobile app-install campaigns, influencer marketing, social media management, print/outdoor creative campaigns, technical SEO, and email/WhatsApp lifecycle retention.",
  },
  {
    question: "Can we hire you only for product development or only for marketing & ads?",
    answer:
      "Yes. You can engage us solely for custom web/mobile/SaaS development, solely for multi-channel advertising & marketing retainers, or as an integrated partner handling both build and market growth under one roof.",
  },
  {
    question: "How fast can you launch a campaign or build a digital product?",
    answer:
      "Advertising campaigns, creative kits, and conversion landing pages launch in 5–7 days. Custom web platforms, mobile apps, and SaaS MVPs typically launch in 3–6 weeks via weekly milestone demos.",
  },
  {
    question: "How do we get started or request a proposal?",
    answer:
      "Click 'CONNECT' in the header to open our inquiry form, select your focus area (Product Development, Advertising, Marketing & SEO, Brand & Creative, or AI/Retainers), and share a quick brief. We reply within 24 hours with a tailored plan and quote.",
  },
];
