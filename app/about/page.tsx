import type { Metadata } from "next";
import { Code2, Megaphone, Palette, TrendingUp } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessSection } from "@/components/home/ProcessSection";
import { FinalCtaBanner } from "@/components/home/FinalCtaBanner";

export const metadata: Metadata = {
  title: "About UNDUNK Technologies Private Limited",
  description:
    "Learn about UNDUNK Technologies Private Limited—a client-focused digital product development, marketing, and all-types advertising company.",
};

const pillars = [
  {
    icon: Code2,
    title: "Digital Product Development for Clients",
    description:
      "We engineer custom websites, web applications, iOS/Android mobile apps, eCommerce platforms, and multi-tenant SaaS products tailored for founders and companies—with 100% client IP ownership.",
  },
  {
    icon: Megaphone,
    title: "All-Types Advertising & Paid Media",
    description:
      "From Google Search, Display, Shopping, and YouTube video ads to Meta, LinkedIn, app-install UA, and print/OOH brand promotions—we manage omni-channel advertising engineered for ROI.",
  },
  {
    icon: TrendingUp,
    title: "Marketing, Social Media & SEO Growth",
    description:
      "We pair paid campaigns with compounding organic visibility: social media management, influencer collaborations, content marketing, technical SEO, local search, and retention funnels.",
  },
  {
    icon: Palette,
    title: "Brand Identity, Creatives & AI Automation",
    description:
      "Sharp visual identities, high-converting ad creative suites, modern UI/UX design systems, and practical AI workflow automation that save teams time and strengthen every customer touchpoint.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="About UNDUNK Technologies Private Limited"
            title="Your Technology & 360° Marketing Partner"
            description="Operating under the undunk brand, UNDUNK Technologies Private Limited helps individuals, startups, businesses, and enterprises build custom digital products and market them across every channel."
          />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="space-y-3 rounded-2xl border border-border bg-surface p-6 sm:p-7"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#14499b]/10 text-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="font-display text-xl font-bold text-text-primary">
                    {pillar.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="space-y-6">
            <SectionHeading
              eyebrow="Who We Serve"
              title="Supporting Businesses of Every Size"
              description="We tailor both our engineering sprints and marketing/advertising plans to the exact goals of your company or brand."
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {siteConfig.industriesServed.map((industry) => (
                <div
                  key={industry.title}
                  className="space-y-1.5 rounded-2xl border border-border bg-surface p-5"
                >
                  <h3 className="font-display text-base font-bold text-text-primary">
                    {industry.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-text-secondary">
                    {industry.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <SectionHeading
              eyebrow="Technology & Marketing Stack"
              title="Platforms & Tools We Work With"
              description="Modern software frameworks, cloud infrastructure, advertising networks, and growth analytics chosen for reliability and measurable outcomes."
            />

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {siteConfig.techStack.map((group) => (
                <div
                  key={group.category}
                  className="space-y-3 rounded-2xl border border-border bg-surface p-5"
                >
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-accent-2">
                    {group.category}
                  </h3>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-border bg-bg px-3 py-1.5 text-xs font-medium text-text-primary"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProcessSection />
      <FinalCtaBanner />
    </>
  );
}
