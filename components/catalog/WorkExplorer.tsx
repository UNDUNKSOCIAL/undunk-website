"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  portfolioData,
  workCategories,
  type WorkCategory,
} from "@/data/portfolio";
import { WorkCard } from "@/components/catalog/WorkCard";

export function WorkExplorer({ maxItems }: { maxItems?: number }) {
  const [selectedCategory, setSelectedCategory] = useState<WorkCategory>("All");

  const filtered =
    selectedCategory === "All"
      ? portfolioData
      : portfolioData.filter((item) => item.category === selectedCategory);

  const visibleItems = maxItems ? filtered.slice(0, maxItems) : filtered;

  return (
    <div className="space-y-8">
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter case studies by category"
      >
        {workCategories.map((category) => {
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
                  layoutId="work-filter-pill"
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
        {visibleItems.map((item) => (
          <WorkCard key={item.slug} item={item} />
        ))}
      </div>
    </div>
  );
}
