import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudyItem } from "@/data/portfolio";
import { accentMap } from "@/components/ui/AccentStyles";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function WorkCard({ item }: { item: CaseStudyItem }) {
  const tone = accentMap[item.accent];

  return (
    <SpotlightCard accent={item.accent} className="h-full p-6">
      <div className="flex h-full flex-col justify-between gap-5">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${tone.badge}`}
            >
              {item.category}
            </span>
            <span className="text-xs font-medium text-text-muted">{item.year}</span>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-medium text-text-muted">{item.client}</p>
            <h3 className="font-display text-lg font-bold leading-snug text-text-primary">
              {item.title}
            </h3>
          </div>

          <div className="space-y-2.5 rounded-xl border border-border bg-bg/70 p-3.5 text-xs leading-relaxed">
            <div>
              <span className="font-semibold uppercase tracking-wider text-text-muted">
                Challenge:{" "}
              </span>
              <span className="text-text-secondary">{item.challenge}</span>
            </div>
            <div className="border-t border-border pt-2">
              <span className="font-semibold uppercase tracking-wider text-accent">
                {item.category === "Product Builds"
                  ? "What We Built: "
                  : "What We Executed: "}
              </span>
              <span className="text-text-secondary">{item.solution}</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">
              Measurable Results
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {item.results.slice(0, 2).map((res) => (
                <div
                  key={res.label}
                  className="rounded-xl border border-border bg-bg p-3"
                >
                  <div className="font-display text-base font-bold text-accent tabular-nums">
                    {res.value}
                  </div>
                  <div className="text-[11px] text-text-muted">{res.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4 border-t border-border pt-4">
          <div className="flex flex-wrap gap-1.5">
            {item.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border bg-bg px-2.5 py-0.5 text-[11px] font-medium text-text-secondary"
              >
                {tech}
              </span>
            ))}
          </div>

          <Link
            href={`/work/${item.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-accent transition-opacity hover:opacity-80"
          >
            Read Case Study
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </SpotlightCard>
  );
}
