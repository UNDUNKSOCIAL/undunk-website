import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Code2, Megaphone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site";

const deliveryTracks = [
  {
    icon: Code2,
    tag: "Track 01 • Engineering",
    title: "Digital Product Builds",
    timeline: "2–8 Weeks",
    points: [
      "Websites, mobile apps & SaaS MVPs",
      "AI automation & conversion UI/UX",
    ],
    href: "/services?track=product",
    cta: "View Product Track",
  },
  {
    icon: Megaphone,
    tag: "Track 02 • Growth",
    title: "Performance Marketing & Ads",
    timeline: "5–7 Days",
    points: [
      "Google, Meta, YouTube & LinkedIn ads",
      "Social media, SEO & print/OOH media",
    ],
    href: "/services?track=marketing",
    cta: "View Marketing Track",
  },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-surface">
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.42]"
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
        className="pointer-events-none absolute -top-36 right-[-6%] h-[420px] w-[620px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(29,225,247,0.34) 0%, rgba(20,73,155,0.22) 52%, transparent 74%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pb-16 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Outcome-Driven Column */}
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#14499b]/15 bg-[#14499b]/[0.04] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.2)]" />
              <span>{siteConfig.legalName}</span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-text-primary sm:text-5xl lg:text-[54px] lg:leading-[1.06]">
              We Build Custom{" "}
              <span className="text-gradient-accent">Digital Products</span>{" "}
              &amp; Scale Brands With{" "}
              <span className="text-gradient-accent">Performance Marketing</span>.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              One senior partner for startups, businesses, and enterprises—shipping
              web apps, mobile apps, SaaS, and AI tools alongside ROI-tracked
              Google, Meta, YouTube, LinkedIn, SEO, and OOH campaigns.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/connect?need=website-app"
                className="group inline-flex items-center gap-2.5 rounded-lg bg-gradient-to-r from-[#17357d] via-[#14499b] to-[#0e7490] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-4px_rgba(20,73,155,0.38)] ring-1 ring-inset ring-white/15 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-4px_rgba(14,116,144,0.45)]"
              >
                <span>Build a Digital Product</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/connect?need=paid-ads"
                className="group inline-flex items-center gap-2 rounded-lg border border-[#14499b]/30 bg-surface px-5 py-3 text-sm font-semibold text-accent shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-[#14499b]/[0.04]"
              >
                <span>Launch an Ad Campaign</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-medium text-text-muted">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-accent-2" />
                <span>Hire Standalone or Combined</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-accent-2" />
                <span>Direct Senior Engineering &amp; Media Team</span>
              </span>
            </div>
          </div>

          {/* Right Dual-Track Operating Panel */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#17357d]/15 bg-surface/95 shadow-[0_24px_54px_-16px_rgba(11,22,44,0.12)]">
              <div className="h-1 w-full bg-gradient-to-r from-[#17357d] via-[#0e74d1] to-[#1de1f7]" />

              <div className="space-y-4 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 border-b border-border pb-3.5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted">
                      Two Integrated Tracks
                    </p>
                    <p className="font-display text-base font-bold text-text-primary">
                      Build &amp; Grow Under One Roof
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Open
                  </span>
                </div>

                <div className="space-y-3">
                  {deliveryTracks.map((track) => {
                    const Icon = track.icon;
                    return (
                      <div
                        key={track.title}
                        className="rounded-xl border border-border bg-bg/70 p-4 transition-colors hover:border-[#14499b]/25 hover:bg-surface"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#14499b]/10 text-accent">
                              <Icon className="h-4 w-4" />
                            </span>
                            <div>
                              <p className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">
                                {track.tag}
                              </p>
                              <h2 className="font-display text-sm font-bold text-text-primary">
                                {track.title}
                              </h2>
                            </div>
                          </div>
                          <span className="shrink-0 rounded-md border border-border bg-surface px-2 py-0.5 text-[11px] font-semibold text-accent-2">
                            {track.timeline}
                          </span>
                        </div>

                        <ul className="mt-3 space-y-1.5">
                          {track.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-center gap-2 text-xs text-text-secondary"
                            >
                              <span
                                aria-hidden="true"
                                className="h-1 w-1 rounded-full bg-accent-2"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>

                        <Link
                          href={track.href}
                          className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                        >
                          {track.cta}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between border-t border-border pt-3.5 text-xs text-text-muted">
                  <span>{siteConfig.availability}</span>
                  <Link
                    href="/work"
                    className="inline-flex items-center gap-1 font-semibold text-text-primary hover:text-accent"
                  >
                    Case Studies
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
