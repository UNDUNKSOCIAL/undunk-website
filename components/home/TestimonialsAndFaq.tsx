"use client";

import { useState } from "react";
import { ChevronDown, Quote } from "lucide-react";
import { faqData, testimonialsData } from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TestimonialsAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-border py-20">
      <div className="mx-auto max-w-6xl space-y-20 px-4 sm:px-6 lg:px-8">
        <div id="reviews" className="scroll-mt-24">
          <SectionHeading
            eyebrow="Client Feedback"
            title="Trusted by Founders, Brands & Companies"
            description="Measurable outcomes when engineering and performance marketing share one roadmap."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonialsData.map((t) => (
              <div
                key={t.author}
                className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-xs"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <Quote className="h-5 w-5 text-accent-2" />
                    <span className="rounded-full border border-[#14499b]/20 bg-[#14499b]/8 px-2.5 py-0.5 text-xs font-semibold text-accent">
                      {t.metric}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <div className="font-display text-sm font-bold text-text-primary">
                    {t.author}
                  </div>
                  <div className="text-xs text-text-muted">
                    {t.role}, {t.company}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="faq" className="scroll-mt-24 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="FAQ"
              title="Clear, Transparent Answers"
              description="Everything you need to know about IP ownership, delivery timelines, standalone vs. combined hiring, and engagement models."
            />
          </div>

          <div className="space-y-3 lg:col-span-7">
            {faqData.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-border-strong"
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-sm font-semibold text-text-primary sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-text-muted transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-accent" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="border-t border-border bg-bg/50 px-5 py-4 text-sm leading-relaxed text-text-secondary"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
