import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkExplorer } from "@/components/catalog/WorkExplorer";
import { FinalCtaBanner } from "@/components/home/FinalCtaBanner";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies",
  description:
    "Selected Product Builds and Marketing & Growth case studies delivered by UNDUNK Technologies Private Limited.",
};

export default function WorkPage() {
  return (
    <>
      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Selected Work & Results"
            title="Product Builds & Marketing Case Studies"
            description="Every engagement breaks down the challenge, what we built or executed, the tools and channels used, and measurable outcomes."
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
