import { siteConfig } from "@/data/site";

export function SocialProofBar() {
  return (
    <section
      aria-label="Client trust and key performance metrics"
      className="border-b border-border bg-bg"
    >
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Client Logo Strip */}
        <div className="flex flex-col items-start justify-between gap-4 border-b border-border pb-7 lg:flex-row lg:items-center lg:gap-8">
          <p className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted">
            Trusted by teams &amp; brands
          </p>
          <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:flex lg:w-auto lg:flex-1 lg:flex-wrap lg:items-center lg:justify-between lg:gap-x-6 lg:gap-y-3">
            {siteConfig.clientLogos.map((client) => (
              <div
                key={client.name}
                className="flex flex-col items-start rounded-lg px-2 py-1 lg:items-center"
              >
                <span className="font-display text-sm font-bold tracking-tight text-text-primary/80 transition-colors hover:text-accent sm:text-[15px]">
                  {client.name}
                </span>
                <span className="text-[10px] font-medium uppercase tracking-wider text-text-muted">
                  {client.sector}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Key Metrics Row */}
        <div className="grid grid-cols-2 gap-4 pt-7 sm:gap-6 lg:grid-cols-4">
          {siteConfig.heroMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-border bg-surface px-4 py-4 shadow-[0_1px_2px_rgba(11,22,44,0.03)] sm:px-5"
            >
              <div className="font-display text-2xl font-bold tracking-tight text-accent tabular-nums sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-0.5 text-sm font-semibold text-text-primary">
                {metric.label}
              </div>
              <div className="mt-0.5 text-xs text-text-muted">{metric.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
