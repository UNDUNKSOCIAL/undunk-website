import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowUpRight, Globe, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { DirectEmailCard } from "@/components/contact/DirectEmailCard";

export const metadata: Metadata = {
  title: "Connect",
  description:
    "Connect with UNDUNK Technologies Private Limited at contact@undunk.com to start a digital product build or marketing campaign.",
};

export default function ContactPage() {
  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hi UNDUNK Technologies, I'd like to discuss a project.",
  )}`;

  return (
    <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24">
      {/* Subtle architectural background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.38]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(23, 53, 125, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(23, 53, 125, 0.045) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 0%, #000 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 0%, #000 30%, transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-8%] h-[360px] w-[520px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(29,225,247,0.32) 0%, rgba(20,73,155,0.2) 55%, transparent 75%)",
        }}
      />

      <div className="relative mx-auto max-w-5xl space-y-10 px-4 sm:px-6 lg:space-y-12 lg:px-8">
        {/* Clean Minimal Heading */}
        <div className="max-w-2xl space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
            Connect
          </p>
          <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-text-primary sm:text-5xl">
            Let&apos;s Build{" "}
            <span className="text-gradient-accent">Together.</span>
          </h1>
          <p className="text-base leading-relaxed text-text-secondary sm:text-lg">
            Share your product or marketing brief—we reply within 24 hours.
          </p>
        </div>

        {/* Focused Two-Column Layout */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-[420px] animate-pulse rounded-2xl border border-border bg-surface p-8 shadow-sm" />
              }
            >
              <InquiryForm />
            </Suspense>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#17357d]/15 bg-surface shadow-[0_20px_50px_-24px_rgba(11,22,44,0.12)]">
              <div className="h-1 w-full bg-gradient-to-r from-[#17357d] via-[#0e74d1] to-[#1de1f7]" />
              <div className="space-y-5 p-6 sm:p-7">
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted">
                    Direct Contact
                  </p>
                  <h2 className="font-display text-xl font-bold tracking-tight text-text-primary">
                    Reach Us Directly
                  </h2>
                </div>

                <DirectEmailCard email={siteConfig.contact.email} />

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:-translate-y-0.5 hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <div className="flex items-center gap-2 border-t border-border pt-4 text-xs text-text-muted">
                  <Globe className="h-3.5 w-3.5 shrink-0 text-accent-2" />
                  <span>{siteConfig.contact.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
