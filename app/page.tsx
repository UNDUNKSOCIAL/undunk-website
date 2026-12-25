import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { SocialProofBar } from "@/components/home/SocialProofBar";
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
      <SocialProofBar />

      {/* Unified Tabbed Services Section */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Unified Capabilities"
              title="Two Core Tracks. One Accountable Partner."
              description="Switch between custom digital product development and full-funnel marketing & advertising—hire either track standalone or combine both."
            />
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-4 py-2 text-xs font-semibold text-text-primary transition-colors hover:bg-surface-elevated"
            >
              Full Services View
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <ServicesExplorer />
        </div>
      </section>

      {/* Selected Work Section */}
      <section className="border-t border-border bg-bg py-20">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Selected Work"
              title="Case Studies With Measurable Results"
              description="Filter product builds and performance marketing engagements to see the challenge, execution, stack, and outcomes."
            />
            <Link
              href="/work"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-4 py-2 text-xs font-semibold text-text-primary transition-colors hover:bg-surface-elevated"
            >
              View All Work
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <WorkExplorer />
        </div>
      </section>

      <ProcessSection />
      <TestimonialsAndFaq />
      <FinalCtaBanner />
    </>
  );
}
