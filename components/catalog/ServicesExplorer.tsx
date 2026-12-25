"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Layers, Megaphone } from "lucide-react";
import {
  servicesData,
  serviceTracks,
  type ServiceTrack,
} from "@/data/services";
import { ServiceCard } from "@/components/catalog/ServiceCard";

const focusToSlugMap: Record<string, string> = {
  saas: "multi-tenant-saas",
  design: "brand-ui-ux-design",
  seo: "technical-seo-cro",
};

interface ServicesExplorerProps {
  initialTrack?: ServiceTrack;
  focus?: string;
}

export function ServicesExplorer({
  initialTrack = "product",
  focus,
}: ServicesExplorerProps) {
  const [activeTrack, setActiveTrack] = useState<ServiceTrack>(initialTrack);
  const router = useRouter();
  const pathname = usePathname();
  const highlightedSlug = focus ? focusToSlugMap[focus] : undefined;

  useEffect(() => {
    if (!highlightedSlug) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(highlightedSlug);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [highlightedSlug]);

  const handleSelectTrack = (track: ServiceTrack) => {
    setActiveTrack(track);
    if (pathname === "/services") {
      router.replace(`/services?track=${track}`, { scroll: false });
    }
  };

  const trackMeta =
    serviceTracks.find((t) => t.id === activeTrack) ?? serviceTracks[0];
  const visibleServices = servicesData.filter((s) => s.track === activeTrack);

  return (
    <div className="space-y-8">
      {/* Track Switcher Tabs */}
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="inline-flex flex-col gap-1.5 rounded-xl border border-[#17357d]/10 bg-bg p-1 sm:flex-row"
          role="tablist"
          aria-label="Service tracks"
        >
          {serviceTracks.map((track) => {
            const active = activeTrack === track.id;
            const Icon = track.id === "product" ? Code2 : Megaphone;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                id={`tab-${track.id}`}
                aria-selected={active}
                aria-controls={`panel-${track.id}`}
                onClick={() => handleSelectTrack(track.id)}
                className={`relative inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "text-white"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="service-track-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#17357d] via-[#14499b] to-[#0e7490] shadow-xs"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4 shrink-0" />
                <span className="relative z-10 whitespace-nowrap">
                  {track.label}
                </span>
              </button>
            );
          })}
        </div>

        <p className="max-w-md text-xs leading-relaxed text-text-secondary sm:text-sm lg:text-right">
          {trackMeta.description}
        </p>
      </div>

      {/* Active Track Panel */}
      <div
        id={`panel-${activeTrack}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTrack}`}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {visibleServices.map((service) => (
          <div key={service.slug} id={service.slug} className="h-full scroll-mt-24">
            <ServiceCard
              service={service}
              highlighted={highlightedSlug === service.slug}
            />
          </div>
        ))}

        {/* Balanced 6th Tile: Combined Product + Growth Option */}
        <div className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-dashed border-[#14499b]/35 bg-gradient-to-br from-[#14499b]/[0.05] via-surface to-[#0891b2]/[0.06] p-6">
          <div className="space-y-4">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#14499b]/20 bg-surface text-accent">
              <Layers className="h-5 w-5" />
            </span>
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-accent-2">
                Combined Engagement
              </p>
              <h3 className="font-display text-lg font-bold tracking-tight text-text-primary">
                Need Product + Growth Together?
              </h3>
              <p className="text-sm leading-relaxed text-text-secondary">
                Pair engineering and performance marketing in one unified pod—from
                architecture and launch creatives to live paid media and SEO scaling.
              </p>
            </div>
            <ul className="space-y-1.5 text-xs text-text-secondary">
              <li>• Single roadmap &amp; weekly executive reporting</li>
              <li>• Faster feedback loops between UI, CRO &amp; ads</li>
              <li>• Flexible sprint or monthly retainer billing</li>
            </ul>
          </div>

          <Link
            href="/connect?need=full-growth"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#17357d] via-[#14499b] to-[#0e7490] px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-opacity hover:opacity-95"
          >
            Plan Full Product + Growth
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
