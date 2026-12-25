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
      "UNDUNK shaped our SaaS roadmap, delivered the multi-tenant MVP in 5 weeks, and ran the launch ads that brought in our first 40 paying B2B teams.",
    author: "Daniel Mercer",
    role: "Founder & CEO",
    company: "FinLedger Technologies",
    metric: "$42k MRR in 5 months",
  },
  {
    quote:
      "Having one partner own both our web-to-app funnel and multi-channel Meta/YouTube ads tripled ROAS while cutting acquisition cost nearly in half.",
    author: "Elena Vance",
    role: "Head of Growth",
    company: "Kinetix Labs",
    metric: "3.8x Blended ROAS",
  },
  {
    quote:
      "From brand design and B2B ordering portal engineering to SEO and paid campaigns, UNDUNK Technologies operates like a senior extension of our team.",
    author: "Arjun Nair",
    role: "Co-Founder",
    company: "Veloce Supply Co.",
    metric: "+215% Organic Pipeline",
  },
];

export const faqData: FaqItem[] = [
  {
    question: "Who owns the source code, designs, and ad accounts?",
    answer:
      "You retain 100% IP ownership from day one. All custom source code, Git repositories, domains, cloud hosting, brand creative files, and Google/Meta/LinkedIn ad accounts belong entirely to your company with full documentation and handover.",
  },
  {
    question: "What are your typical delivery and campaign launch timelines?",
    answer:
      "Paid search, social, and video ad campaigns launch in 5–7 days. Conversion landing pages and brand/UI kits ship in 1–3 weeks. Custom web applications and SaaS MVPs typically go live in 3–6 weeks, while iOS/Android mobile apps take 4–8 weeks with weekly milestone demos.",
  },
  {
    question: "Can we hire UNDUNK for development only or marketing/ads only?",
    answer:
      "Yes—both standalone and combined engagements are supported. You can hire us solely for custom digital product engineering, solely for performance marketing & advertising, or as a unified Product + Growth team under one roadmap.",
  },
  {
    question: "What engagement and pricing models do you offer?",
    answer:
      "We offer three transparent options: (1) Fixed-Scope Sprints for clearly defined websites, MVPs, or brand kits with milestone billing, (2) Monthly Retainers for ongoing SEO, paid media, social media, and cloud support, and (3) Dedicated Product + Growth Pods for fast-moving startups and enterprises.",
  },
  {
    question: "Which advertising and marketing channels do you manage?",
    answer:
      "We run full-funnel campaigns across Google Search, Display, Shopping & YouTube video ads, Meta (Facebook/Instagram), LinkedIn B2B lead generation, mobile app-install UA, influencer collaborations, social media management, technical SEO & CRO, and print/OOH brand promotions with QR/UTM tracking.",
  },
  {
    question: "How quickly do you respond and how do we get started?",
    answer:
      "We reply within 24 hours. Complete the 3-step inquiry form on our Connect page, email us at contact@undunk.com (or support@undunk.com for UNDUNK SUPPORT), or tap 'Chat on WhatsApp' to discuss goals, budget, and timeline directly with our senior team.",
  },
];
