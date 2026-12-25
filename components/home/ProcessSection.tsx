import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="scroll-mt-20 border-t border-border bg-surface py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Process"
          title="Four Crisp Steps From Strategy to Scale"
          description="Transparent weekly milestones whether we are building your digital product, launching paid media, or running both together."
        />

        <div className="relative mt-12">
          {/* Subtle connecting timeline line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 right-10 top-6 hidden h-px bg-gradient-to-r from-[#17357d]/20 via-[#0e74d1]/40 to-[#1de1f7]/35 lg:block"
          />

          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {siteConfig.processSteps.map((step) => (
              <li
                key={step.step}
                className="relative flex h-full flex-col justify-between rounded-2xl border border-border bg-bg p-6"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#14499b]/25 bg-surface font-display text-sm font-bold text-accent shadow-xs">
                      {step.step}
                    </span>
                    <span className="rounded-md border border-border bg-surface px-2.5 py-0.5 text-xs font-medium text-text-secondary">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-text-primary">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    {step.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-1.5 border-t border-border pt-4">
                  {step.deliverables.map((item) => (
                    <li
                      key={item}
                      className="text-xs font-medium text-text-muted"
                    >
                      • {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
