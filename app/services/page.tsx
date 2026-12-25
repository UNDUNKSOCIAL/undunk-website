import type { Metadata } from "next";
import type { ServiceTrack } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServicesExplorer } from "@/components/catalog/ServicesExplorer";
import { ProcessSection } from "@/components/home/ProcessSection";
import { FinalCtaBanner } from "@/components/home/FinalCtaBanner";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore UNDUNK Technologies Private Limited services across two integrated tracks: Digital Product Development and Marketing & Advertising.",
};

function resolveTrack(raw?: string): ServiceTrack {
  return raw === "marketing" ? "marketing" : "product";
}

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ track?: string; focus?: string }>;
}) {
  const { track, focus } = await searchParams;
  const initialTrack = resolveTrack(track);

  return (
    <>
      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Services • UNDUNK Technologies Private Limited"
            title="Digital Product Development & Marketing & Advertising"
            description="End-to-end engineering for web, mobile, SaaS, and AI products alongside ROI-tracked advertising, SEO, social media, and print/OOH brand campaigns."
          />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ServicesExplorer
            key={`${initialTrack}-${focus ?? ""}`}
            initialTrack={initialTrack}
            focus={focus}
          />
        </div>
      </section>

      <ProcessSection />
      <FinalCtaBanner />
    </>
  );
}
