import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { accentMap } from "@/components/ui/AccentStyles";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ServiceIcon } from "@/components/catalog/ServiceIcon";

interface ServiceCardProps {
  service: ServiceItem;
  showFullDetails?: boolean;
}

export function ServiceCard({ service, showFullDetails = false }: ServiceCardProps) {
  const tone = accentMap[service.accent];

  return (
    <SpotlightCard accent={service.accent} className="h-full p-6">
      <div className="flex h-full flex-col justify-between gap-6">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl border ${tone.iconBg} ${tone.iconText}`}
            >
              <ServiceIcon name={service.iconName} className="h-5 w-5" />
            </div>
            <span
              className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${tone.badge}`}
            >
              {service.startingLabel}
            </span>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
              {service.category}
            </p>
            <h3 className="font-display text-lg font-bold tracking-tight text-text-primary">
              {service.title}
            </h3>
            <p className="text-sm leading-relaxed text-text-secondary">
              {showFullDetails ? service.description : service.tagline}
            </p>
          </div>

          <ul className="space-y-2 pt-1">
            {(showFullDetails ? service.deliverables : service.deliverables.slice(0, 3)).map(
              (item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-relaxed text-text-secondary"
                >
                  <CheckCircle2 className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${tone.iconText}`} />
                  <span>{item}</span>
                </li>
              ),
            )}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <div className="flex items-center gap-1.5 text-xs text-text-muted">
            <Clock className="h-3.5 w-3.5" />
            <span>{service.timeline}</span>
          </div>

          <Link
            href={`/contact?service=${service.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-accent transition-opacity hover:opacity-80"
          >
            Inquire Now
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </SpotlightCard>
  );
}
