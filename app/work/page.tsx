import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkExplorer } from "@/components/catalog/WorkExplorer";
import { FinalCtaBanner } from "@/components/home/FinalCtaBanner";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies",
  description:
    "Selected client digital product builds, brand campaigns, and advertising growth case studies delivered by UNDUNK Technologies Private Limited.",
};

export default function WorkPage() {
  return (
    <>
      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Client Work & Results"
            title="Case Studies Across Product, Marketing & Advertising"
            description="Every client engagement is measured by shipped software quality, brand impact, conversion velocity, and measurable ROI."
          />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <WorkExplorer />
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
