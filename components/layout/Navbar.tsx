"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

interface HeaderTab {
  label: string;
  href: string;
  match: (pathname: string, track: string | null, focus: string | null) => boolean;
}

const headerTabs: HeaderTab[] = [
  {
    label: "Product Dev",
    href: "/services?track=product",
    match: (pathname, track, focus) =>
      pathname === "/services" && (track === "product" || !track) && !focus,
  },
  {
    label: "SaaS & AI",
    href: "/services?track=product&focus=saas",
    match: (pathname, track, focus) =>
      pathname === "/services" && (track === "product" || !track) && focus === "saas",
  },
  {
    label: "Brand & UI",
    href: "/services?track=product&focus=design",
    match: (pathname, track, focus) =>
      pathname === "/services" && (track === "product" || !track) && focus === "design",
  },
  {
    label: "Paid Ads",
    href: "/services?track=marketing",
    match: (pathname, track, focus) =>
      pathname === "/services" && track === "marketing" && !focus,
  },
  {
    label: "SEO & Social",
    href: "/services?track=marketing&focus=seo",
    match: (pathname, track, focus) =>
      pathname === "/services" && track === "marketing" && focus === "seo",
  },
  {
    label: "Work",
    href: "/work",
    match: (pathname) => pathname === "/work" || pathname.startsWith("/work/"),
  },
  {
    label: "Process",
    href: "/#process",
    match: () => false,
  },
  {
    label: "Reviews",
    href: "/#reviews",
    match: () => false,
  },
  {
    label: "FAQ",
    href: "/#faq",
    match: () => false,
  },
  {
    label: "About",
    href: "/about",
    match: (pathname) => pathname === "/about" || pathname.startsWith("/about/"),
  },
];

function DesktopNavTabs() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const track = searchParams.get("track");
  const focus = searchParams.get("focus");

  return (
    <nav
      aria-label="Primary Navigation"
      className="hidden items-center gap-0 rounded-lg border border-[#17357d]/10 bg-bg/90 p-1 shadow-[inset_0_1px_2px_rgba(11,22,44,0.03)] lg:flex xl:gap-0.5"
    >
      {headerTabs.map((tab) => {
        const active = tab.match(pathname, track, focus);
        return (
          <Link
            key={tab.label}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            className={`relative inline-flex items-center justify-center whitespace-nowrap rounded-md px-1.5 py-1.5 text-[11px] transition-all duration-200 xl:px-2.5 xl:text-[13px] 2xl:px-3.5 2xl:text-sm ${
              active
                ? "bg-surface font-semibold text-accent shadow-[0_1px_3px_rgba(11,22,44,0.08)] ring-1 ring-[#17357d]/10"
                : "font-medium text-text-secondary hover:bg-surface/70 hover:text-text-primary"
            }`}
          >
            <span>{tab.label}</span>
            {active && (
              <span
                aria-hidden="true"
                className="absolute inset-x-2 -bottom-px h-[2px] bg-gradient-to-r from-[#17357d] via-[#0e74d1] to-[#1de1f7]"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}

function DesktopNavFallback() {
  return (
    <nav
      aria-label="Primary Navigation"
      className="hidden items-center gap-0 rounded-lg border border-[#17357d]/10 bg-bg/90 p-1 shadow-[inset_0_1px_2px_rgba(11,22,44,0.03)] lg:flex xl:gap-0.5"
    >
      {headerTabs.map((tab) => (
        <Link
          key={tab.label}
          href={tab.href}
          className="relative inline-flex items-center justify-center whitespace-nowrap rounded-md px-1.5 py-1.5 text-[11px] font-medium text-text-secondary xl:px-2.5 xl:text-[13px] 2xl:px-3.5 2xl:text-sm"
        >
          <span>{tab.label}</span>
        </Link>
      ))}
    </nav>
  );
}

function MobileNavTabs({ onClose }: { onClose: () => void }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const track = searchParams.get("track");
  const focus = searchParams.get("focus");

  return (
    <>
      {headerTabs.map((tab) => {
        const active = tab.match(pathname, track, focus);
        return (
          <Link
            key={tab.label}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            onClick={onClose}
            className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm transition-colors ${
              active
                ? "bg-bg font-semibold text-accent ring-1 ring-[#17357d]/12"
                : "font-medium text-text-secondary hover:bg-surface-elevated hover:text-text-primary"
            }`}
          >
            <span>{tab.label}</span>
            {active && (
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent-2"
              />
            )}
          </Link>
        );
      })}
    </>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isConnectActive =
    pathname === "/connect" || pathname.startsWith("/connect/");

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-[var(--surface-glass)] backdrop-blur-md">
      <div className="flex h-[68px] w-full items-center justify-between px-5 sm:px-7 lg:px-10 xl:px-12">
        <BrandLogo size="lg" />

        <Suspense fallback={<DesktopNavFallback />}>
          <DesktopNavTabs />
        </Suspense>

        <div className="flex items-center gap-2.5">
          <Link
            href="/connect"
            aria-current={isConnectActive ? "page" : undefined}
            className={`hidden h-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-[#17357d] via-[#14499b] to-[#0e7490] px-4 text-xs font-bold tracking-[0.06em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-3px_rgba(14,116,144,0.45)] sm:inline-flex lg:h-10 lg:px-5 lg:text-sm ${
              isConnectActive
                ? "shadow-[0_6px_20px_-2px_rgba(14,116,144,0.45)] ring-2 ring-[#1de1f7]/60"
                : "shadow-[0_4px_14px_-2px_rgba(20,73,155,0.35)] ring-1 ring-inset ring-white/15"
            }`}
          >
            CONNECT
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-text-primary lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-surface px-4 pb-6 pt-3 lg:hidden">
          <nav
            aria-label="Mobile Navigation"
            className="grid grid-cols-2 gap-1.5 sm:grid-cols-3"
          >
            <Suspense fallback={null}>
              <MobileNavTabs onClose={() => setMobileOpen(false)} />
            </Suspense>
          </nav>
          <Link
            href="/connect"
            onClick={() => setMobileOpen(false)}
            className="mt-3 inline-flex h-10 w-full items-center justify-center rounded-lg bg-gradient-to-r from-[#17357d] via-[#14499b] to-[#0e7490] px-4 text-sm font-bold tracking-[0.06em] text-white shadow-[0_4px_14px_-2px_rgba(20,73,155,0.35)] ring-1 ring-inset ring-white/15"
          >
            CONNECT
          </Link>
        </div>
      )}
    </header>
  );
}
