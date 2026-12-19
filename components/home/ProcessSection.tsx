import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProcessSection() {
  return (
    <section className="border-t border-border bg-surface py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How We Work"
          title="From Brief to Launch & Measurable Growth"
          description="One accountable partner uniting custom digital product development, creative branding, and all-types marketing & advertising."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {siteConfig.processSteps.map((step) => (
            <div
              key={step.step}
              className="flex h-full flex-col justify-between rounded-2xl border border-border bg-bg p-6"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-bold text-accent">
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
