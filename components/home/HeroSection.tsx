import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Megaphone,
  Palette,
  TrendingUp,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { BrandLogo } from "@/components/ui/BrandLogo";

const practiceAreas = [
  {
    icon: Code2,
    title: "Digital Product Development",
    badge: "Web, App & SaaS",
    description: "Custom websites, mobile apps, client portals & scalable SaaS builds.",
    href: "/contact?service=custom-product-development",
  },
  {
    icon: Megaphone,
    title: "All-Types Advertising",
    badge: "360° Media",
    description: "Google, Meta, YouTube, LinkedIn, app-install, print & OOH campaigns.",
    href: "/contact?service=all-types-advertising",
  },
  {
    icon: TrendingUp,
    title: "Marketing, Social & SEO",
    badge: "Full-Funnel Growth",
    description: "Social media, influencer marketing, content, SEO, email & CRO.",
    href: "/contact?service=social-influencer-marketing",
  },
  {
    icon: Palette,
    title: "Brand, Creative & AI Ops",
    badge: "Design & AI",
    description: "Logos, ad creatives, Figma UI/UX systems & workflow automation.",
    href: "/contact?service=brand-identity-ui-ux",
  },
];

const trustSignals = [
  "Web, Mobile & Custom SaaS Development",
  "Digital, Video, Social & Brand Advertising",
  "100% Client IP & ROI-Focused Delivery",
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-surface">
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(23, 53, 125, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(23, 53, 125, 0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 25%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 25%, #000 35%, transparent 100%)",
        }}
      />

      {/* Top-right brand cobalt & cyan ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 right-[-6%] h-[440px] w-[640px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(29,225,247,0.34) 0%, rgba(20,73,155,0.22) 52%, transparent 74%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-14 sm:pt-14 lg:px-8 lg:pb-16 lg:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Executive Column */}
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#14499b]/15 bg-[#14499b]/[0.04] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.2)]" />
              <span>UNDUNK Technologies Private Limited</span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-text-primary sm:text-5xl lg:text-[52px] lg:leading-[1.06]">
              Digital{" "}
              <span className="text-gradient-accent">Products</span> &amp; 360°{" "}
              <span className="text-gradient-accent">Marketing</span> for Growing Brands.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              UNDUNK Technologies Private Limited partners with founders,
              businesses, and enterprises to engineer custom digital products
              and run all types of marketing, brand promotion, and advertising
              campaigns that turn attention into revenue.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-lg bg-gradient-to-r from-[#17357d] via-[#14499b] to-[#0e7490] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-4px_rgba(20,73,155,0.38)] ring-1 ring-inset ring-white/15 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-4px_rgba(14,116,144,0.45)]"
              >
                <span>Start a Project</span>
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-white/15 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-5 py-3 text-sm font-semibold text-text-primary shadow-xs transition-all duration-200 hover:border-[#14499b]/35 hover:bg-surface-elevated"
              >
                Explore Services
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-medium text-text-muted">
              {trustSignals.map((signal) => (
                <span key={signal} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-accent-2" />
                  <span>{signal}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Right Client Capabilities Panel */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#17357d]/15 bg-surface/95 shadow-[0_24px_54px_-16px_rgba(11,22,44,0.12)] backdrop-blur-sm">
              <div className="h-1 w-full bg-gradient-to-r from-[#17357d] via-[#0e74d1] to-[#1de1f7]" />

              <div className="p-5">
                <div className="flex items-center justify-between border-b border-border pb-3.5">
                  <BrandLogo size="sm" />
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14499b]/[0.07] px-2.5 py-1 text-[11px] font-semibold text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
                    Client Services
                  </span>
                </div>

                <div className="mt-3.5 space-y-2">
                  {practiceAreas.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="group flex items-start gap-3 rounded-xl border border-border bg-bg/65 p-3 transition-all duration-200 hover:border-[#14499b]/30 hover:bg-surface hover:shadow-sm"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#14499b]/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex items-center justify-between gap-2">
                            <h2 className="font-display text-sm font-semibold text-text-primary transition-colors group-hover:text-accent">
                              {item.title}
                            </h2>
                            <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-accent-2">
                              {item.badge}
                              <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                            </span>
                          </div>
                          <p className="text-xs leading-relaxed text-text-secondary">
                            {item.description}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-text-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {siteConfig.availability}
                  </span>
                  <Link
                    href="/work"
                    className="inline-flex items-center gap-1 font-semibold text-accent transition-colors hover:text-[var(--accent-hover)] hover:underline"
                  >
                    Client Work
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Executive Metrics Rail */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-border shadow-[0_8px_24px_-12px_rgba(11,22,44,0.08)]">
          <div className="grid grid-cols-2 gap-px lg:grid-cols-4">
            {siteConfig.heroMetrics.map((metric) => (
              <div key={metric.label} className="bg-surface p-4 sm:px-6 sm:py-5">
                <div className="font-display text-2xl font-bold tracking-tight text-accent tabular-nums sm:text-3xl">
                  {metric.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-text-primary">
                  {metric.label}
                </div>
                <div className="mt-0.5 text-xs text-text-muted">{metric.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
