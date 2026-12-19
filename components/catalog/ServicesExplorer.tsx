"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  serviceCategories,
  servicesData,
  type ServiceCategory,
} from "@/data/services";
import { ServiceCard } from "@/components/catalog/ServiceCard";

interface ServicesExplorerProps {
  maxItems?: number;
  showFullDetails?: boolean;
  initialCategory?: ServiceCategory;
}

export function ServicesExplorer({
  maxItems,
  showFullDetails = false,
  initialCategory = "All",
}: ServicesExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>(initialCategory);

  const filtered =
    selectedCategory === "All"
      ? servicesData
      : servicesData.filter((s) => s.category === selectedCategory);

  const visibleServices = maxItems ? filtered.slice(0, maxItems) : filtered;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter services by category">
        {serviceCategories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`relative rounded-lg border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? "border-transparent text-white"
                  : "border-border bg-surface text-text-secondary hover:border-border-strong hover:text-text-primary"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="service-filter-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-lg bg-accent"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleServices.map((service) => (
          <ServiceCard
            key={service.slug}
            service={service}
            showFullDetails={showFullDetails}
          />
        ))}
      </div>
    </div>
  );
}
