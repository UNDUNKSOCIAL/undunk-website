import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { accentMap } from "@/components/ui/AccentStyles";
import { FinalCtaBanner } from "@/components/home/FinalCtaBanner";

export function generateStaticParams() {
  return portfolioData.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = portfolioData.find((p) => p.slug === slug);
  if (!item) {
    return { title: "Case Study Not Found" };
  }
  return {
    title: item.title,
    description: item.summary,
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = portfolioData.find((p) => p.slug === slug);

  if (!item) {
    notFound();
  }

  const tone = accentMap[item.accent];

  return (
    <>
      <section className="border-b border-border bg-surface py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <span
              className={`rounded-full border px-3 py-1 text-xs font-medium ${tone.badge}`}
            >
              {item.category}
            </span>
            <span className="rounded-full border border-border bg-bg px-3 py-1 text-xs font-medium text-text-secondary">
              {item.year}
            </span>
            <span className="text-xs font-medium text-text-muted">{item.client}</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
            {item.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {item.summary}
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {item.results.map((result) => (
              <div
                key={result.label}
                className="rounded-2xl border border-border bg-surface p-5"
              >
                <div className="font-display text-2xl font-bold text-accent">
                  {result.value}
                </div>
                <div className="mt-1 text-xs font-medium text-text-muted">
                  {result.label}
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-2.5 rounded-2xl border border-border bg-surface p-6">
              <h2 className="font-display text-lg font-bold text-text-primary">
                The Challenge
              </h2>
              <p className="text-sm leading-relaxed text-text-secondary">
                {item.challenge}
              </p>
            </div>
            <div className="space-y-2.5 rounded-2xl border border-border bg-surface p-6">
              <h2 className="font-display text-lg font-bold text-text-primary">
                Our Solution
              </h2>
              <p className="text-sm leading-relaxed text-text-secondary">
                {item.solution}
              </p>
            </div>
            <div className="space-y-2.5 rounded-2xl border border-border bg-surface p-6">
              <h2 className="font-display text-lg font-bold text-text-primary">
                Growth Impact
              </h2>
              <p className="text-sm leading-relaxed text-text-secondary">
                {item.growthImpact}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-surface p-6 md:flex-row md:items-center">
            <div className="space-y-4">
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                  Services Delivered
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {item.servicesUsed.map((service) => (
                    <span
                      key={service}
                      className="rounded-md border border-[#14499b]/15 bg-[#14499b]/[0.06] px-2.5 py-1 text-xs font-medium text-accent"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                  Technology Stack
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {item.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-bg px-2.5 py-1 text-xs font-medium text-text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/connect"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-hover)]"
            >
              Start a Similar Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
