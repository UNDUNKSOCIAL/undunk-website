import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock, Users } from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { accentMap } from "@/components/ui/AccentStyles";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ServiceIcon } from "@/components/catalog/ServiceIcon";

interface ServiceCardProps {
  service: ServiceItem;
  highlighted?: boolean;
}

export function ServiceCard({
  service,
  highlighted = false,
}: ServiceCardProps) {
  const tone = accentMap[service.accent];

  return (
    <SpotlightCard
      accent={service.accent}
      className={`h-full p-6 ${
        highlighted
          ? "border-accent ring-2 ring-[#14499b]/25 shadow-[0_14px_34px_-12px_rgba(20,73,155,0.28)]"
          : ""
      }`}
    >
      <div className="flex h-full flex-col justify-between gap-6">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl border ${tone.iconBg} ${tone.iconText}`}
            >
              <ServiceIcon name={service.iconName} className="h-5 w-5" />
            </div>
            <span className="rounded-md border border-border bg-bg px-2 py-0.5 font-mono text-[11px] font-medium text-text-muted">
              {service.code}
            </span>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-display text-lg font-bold tracking-tight text-text-primary">
              {service.title}
            </h3>
            <p className="text-sm leading-relaxed text-text-secondary">
              {service.tagline}
            </p>
          </div>

          <div className="space-y-2 pt-1">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">
              Key Deliverables
            </p>
            <ul className="space-y-2">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-relaxed text-text-secondary"
                >
                  <CheckCircle2
                    className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${tone.iconText}`}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-3 border-t border-border pt-4">
          <div className="space-y-1.5 text-xs">
            <div className="flex items-center gap-2 text-text-secondary">
              <Users className="h-3.5 w-3.5 shrink-0 text-accent" />
              <span>{service.idealClient}</span>
            </div>
            <div className="flex items-center gap-2 text-text-secondary">
              <Clock className="h-3.5 w-3.5 shrink-0 text-accent-2" />
              <span className="font-medium text-text-primary">{service.timeline}</span>
            </div>
          </div>

          <Link
            href={`/connect?need=${service.needParam}&service=${service.slug}`}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-border-strong bg-bg px-3.5 py-2 text-xs font-semibold text-text-primary transition-colors hover:border-accent hover:bg-accent hover:text-white"
          >
            Request Scope &amp; Quote
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </SpotlightCard>
  );
}
