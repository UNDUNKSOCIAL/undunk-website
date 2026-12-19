import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowUpRight, Clock, Globe, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InquiryForm } from "@/components/contact/InquiryForm";

export const metadata: Metadata = {
  title: "Connect",
  description:
    "Connect with UNDUNK Technologies Private Limited for custom digital product development, all-types advertising, social media marketing, SEO, branding, and AI automation.",
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Connect With UNDUNK Technologies Private Limited"
            title="Let's Build & Market Together"
            description="Tell us about the digital product you want built or the advertising and marketing campaigns you need for your company or brand. We reply within 24 hours."
          />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-96 animate-pulse rounded-2xl border border-border bg-surface p-8" />
              }
            >
              <InquiryForm />
            </Suspense>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="space-y-5 rounded-2xl border border-border bg-surface p-6">
              <h2 className="font-display text-lg font-bold text-text-primary">
                Direct Channels
              </h2>

              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-start gap-3.5 rounded-xl border border-border bg-bg p-4 transition-colors hover:border-border-strong"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#14499b]/10 text-accent">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs font-medium uppercase text-text-muted">Email</div>
                  <div className="text-sm font-semibold text-text-primary">
                    {siteConfig.contact.email}
                  </div>
                </div>
              </a>

              <a
                href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 rounded-xl border border-border bg-bg p-4 transition-colors hover:border-border-strong"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0891b2]/10 text-accent-2">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs font-medium uppercase text-text-muted">WhatsApp</div>
                  <div className="text-sm font-semibold text-text-primary">
                    {siteConfig.contact.whatsappDisplay}
                  </div>
                </div>
              </a>

              <div className="space-y-3 border-t border-border pt-4 text-xs text-text-secondary">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-accent" />
                  <span>{siteConfig.contact.responseTime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-accent-2" />
                  <span>{siteConfig.contact.location}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 rounded-2xl border border-border bg-surface p-6">
              <h2 className="font-display text-lg font-bold text-text-primary">
                Follow &amp; Connect
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {[
                  { label: "GitHub", href: siteConfig.socials.github },
                  { label: "LinkedIn", href: siteConfig.socials.linkedin },
                  { label: "X / Twitter", href: siteConfig.socials.x },
                  { label: "Instagram", href: siteConfig.socials.instagram },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-bg px-3.5 py-2 text-xs font-semibold text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
