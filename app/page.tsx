import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { siteConfig } from "@/data/site";
import { HeroSection } from "@/components/home/HeroSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { TestimonialsAndFaq } from "@/components/home/TestimonialsAndFaq";
import { FinalCtaBanner } from "@/components/home/FinalCtaBanner";
import { ServicesExplorer } from "@/components/catalog/ServicesExplorer";
import { WorkExplorer } from "@/components/catalog/WorkExplorer";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <section className="py-20">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Client Services"
              title="Digital Product Development & All-Types Marketing"
              description="Whether you need a custom website, mobile app, SaaS platform, or full-spectrum advertising and brand marketing—UNDUNK Technologies Private Limited delivers under one roof."
            />
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-4 py-2 text-xs font-semibold text-text-primary transition-colors hover:bg-surface-elevated"
            >
              All Services
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <ServicesExplorer maxItems={6} />
        </div>
      </section>

      <section className="border-t border-border bg-surface py-20">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Who We Serve"
            title="Built for Founders, Companies & Brands"
            description="We support individuals, growing businesses, D2C brands, and enterprises across every stage of product building and market expansion."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.industriesServed.map((industry) => (
              <div
                key={industry.title}
                className="space-y-2.5 rounded-2xl border border-border bg-bg p-6 transition-colors hover:border-[#14499b]/25"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#14499b]/10 text-accent">
                  <Building2 className="h-4 w-4" />
                </span>
                <h3 className="font-display text-base font-bold text-text-primary">
                  {industry.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {industry.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-20">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Selected Work"
              title="Client Products & Marketing Campaigns"
              description="Recent engagements combining custom software engineering, sharp UI/UX design, and measurable advertising results."
            />
            <Link
              href="/work"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-4 py-2 text-xs font-semibold text-text-primary transition-colors hover:bg-surface-elevated"
            >
              Case Studies
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <WorkExplorer maxItems={3} />
        </div>
      </section>

      <ProcessSection />
      <TestimonialsAndFaq />
      <FinalCtaBanner />
    </>
  );
}
