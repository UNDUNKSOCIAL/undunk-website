import type { Metadata } from "next";
import { serviceCategories, type ServiceCategory } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServicesExplorer } from "@/components/catalog/ServicesExplorer";
import { ProcessSection } from "@/components/home/ProcessSection";
import { FinalCtaBanner } from "@/components/home/FinalCtaBanner";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore UNDUNK Technologies Private Limited services: custom digital product development, all-types advertising, social media marketing, influencer campaigns, SEO, branding, and AI automation.",
};

function resolveCategory(raw?: string): ServiceCategory {
  if (!raw) return "All";
  return serviceCategories.includes(raw as ServiceCategory)
    ? (raw as ServiceCategory)
    : "All";
}

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const initialCategory = resolveCategory(category);

  return (
    <>
      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Services • UNDUNK Technologies Private Limited"
            title="Digital Product Development & All-Types Marketing"
            description="End-to-end engineering, advertising, creative branding, and growth marketing services delivered for founders, businesses, and companies worldwide."
          />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ServicesExplorer
            key={initialCategory}
            initialCategory={initialCategory}
            showFullDetails
          />
        </div>
      </section>

      <ProcessSection />
      <FinalCtaBanner />
    </>
  );
}
