"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Code2,
  Copy,
  Layers,
  Mail,
  Megaphone,
  MessageCircle,
  Send,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { servicesData } from "@/data/services";

type NeedId = "website-app" | "saas" | "paid-ads" | "full-growth";

interface NeedOption {
  id: NeedId;
  label: string;
  description: string;
  icon: typeof Code2;
  tag: string;
}

const needOptions: NeedOption[] = [
  {
    id: "website-app",
    label: "Website / App",
    description: "Custom websites, eCommerce, iOS & Android apps",
    icon: Code2,
    tag: "Engineering",
  },
  {
    id: "saas",
    label: "SaaS Platform",
    description: "Multi-tenant SaaS MVP, billing, dashboards & AI tools",
    icon: Layers,
    tag: "Product & AI",
  },
  {
    id: "paid-ads",
    label: "Paid Ads / Marketing",
    description: "Google, Meta, YouTube, LinkedIn, SEO, social & OOH",
    icon: Megaphone,
    tag: "Growth",
  },
  {
    id: "full-growth",
    label: "Full Product + Growth",
    description: "End-to-end build plus launch & performance marketing",
    icon: Sparkles,
    tag: "Combined Pod",
  },
];

const budgetOptions = [
  { label: "< $3k", hint: "Landing page, brand kit, or starter ads" },
  { label: "$3k – $10k", hint: "MVP sprint or multi-channel launch" },
  { label: "$10k – $25k", hint: "Full web/mobile app or SaaS build" },
  { label: "$25k+", hint: "Enterprise platform & scale program" },
  { label: "Monthly Retainer", hint: "Ongoing ads, SEO, social & dev" },
];

const timelineOptions = [
  "ASAP (1–2 weeks)",
  "1–2 Months",
  "3+ Months",
  "Flexible / Exploring",
];

const stepMeta = [
  { step: 1, title: "What You Need", shortTitle: "Scope" },
  { step: 2, title: "Budget", shortTitle: "Budget" },
  { step: 3, title: "Timeline & Brief", shortTitle: "Brief" },
] as const;

function isValidNeed(val: string | null): val is NeedId {
  return (
    val === "website-app" ||
    val === "saas" ||
    val === "paid-ads" ||
    val === "full-growth"
  );
}

function resolveInitialNeed(
  needParam: string | null,
  serviceSlug: string | null,
): NeedId {
  if (isValidNeed(needParam)) return needParam;
  const matched = servicesData.find((s) => s.slug === serviceSlug);
  if (matched) return matched.needParam;
  if (serviceSlug?.includes("ads") || serviceSlug?.includes("marketing")) {
    return "paid-ads";
  }
  if (serviceSlug?.includes("saas") || serviceSlug?.includes("ai")) {
    return "saas";
  }
  return "website-app";
}

function buildPrefillNote(serviceSlug: string | null): string {
  const matchedService = servicesData.find((s) => s.slug === serviceSlug);
  if (matchedService) {
    return `Interested in ${matchedService.title}. Here is a quick overview of our goals:`;
  }
  return "";
}

export function InquiryForm() {
  const searchParams = useSearchParams();
  const needParam = searchParams.get("need");
  const serviceParam = searchParams.get("service");

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedNeed, setSelectedNeed] = useState<NeedId>(() =>
    resolveInitialNeed(needParam, serviceParam),
  );
  const [budget, setBudget] = useState("$3k – $10k");
  const [timeline, setTimeline] = useState("1–2 Months");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState(() => buildPrefillNote(serviceParam));
  const [status, setStatus] = useState<
    "idle" | "submitting" | "submitted" | "error"
  >("idle");
  const [errorText, setErrorText] = useState("");
  const [copied, setCopied] = useState(false);

  const activeNeedOption =
    needOptions.find((n) => n.id === selectedNeed) ?? needOptions[0];

  const formattedSummary = `Project Brief for ${siteConfig.legalName}\nName: ${name}\nEmail: ${email}\nCompany: ${company || "N/A"}\nNeed: ${activeNeedOption.label}\nBudget: ${budget}\nTimeline: ${timeline}\n\nDetails:\n${message}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorText(
        "Please fill in your name, work email, and a short project brief.",
      );
      setStatus("error");
      return;
    }

    setErrorText("");
    setStatus("submitting");

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (accessKey) {
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `[UNDUNK Inquiry] ${activeNeedOption.label} — ${name}`,
            from_name: name,
            email,
            company,
            need: activeNeedOption.label,
            budget,
            timeline,
            message,
          }),
        });
        if (!res.ok) throw new Error("Submission failed");
      } catch {
        setErrorText(
          "Could not submit online right now—use the Email or WhatsApp shortcuts below.",
        );
        setStatus("error");
        return;
      }
    }

    setStatus("submitted");
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in some non-HTTPS environments
    }
  };

  if (status === "submitted") {
    const mailtoHref = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
      `[UNDUNK Project] ${activeNeedOption.label} — ${name}`,
    )}&body=${encodeURIComponent(formattedSummary)}`;

    const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
      formattedSummary,
    )}`;

    return (
      <div className="overflow-hidden rounded-2xl border border-[#17357d]/15 bg-surface shadow-[0_24px_60px_-20px_rgba(11,22,44,0.12)]">
        <div className="h-1 w-full bg-gradient-to-r from-[#17357d] via-[#0e74d1] to-emerald-500" />
        <div className="space-y-6 p-7 sm:p-9">
          <div className="flex items-start gap-4">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-700 ring-1 ring-emerald-500/20">
              <Check className="h-6 w-6" />
            </div>
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
                Brief Prepared
              </p>
              <h3 className="font-display text-2xl font-bold tracking-tight text-text-primary">
                Ready for Our Senior Team
              </h3>
              <p className="text-sm leading-relaxed text-text-secondary">
                Thanks,{" "}
                <span className="font-semibold text-text-primary">{name}</span>.
                Your inquiry summary is ready—send it directly via email or
                WhatsApp for fastest scheduling.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 rounded-xl border border-border bg-bg/70 p-4 text-xs sm:grid-cols-3">
            <div className="space-y-0.5">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">
                Selected Track
              </p>
              <p className="font-display text-sm font-bold text-text-primary">
                {activeNeedOption.label}
              </p>
            </div>
            <div className="space-y-0.5 sm:border-l sm:border-border sm:pl-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">
                Budget Range
              </p>
              <p className="font-display text-sm font-bold text-accent">
                {budget}
              </p>
            </div>
            <div className="space-y-0.5 sm:border-l sm:border-border sm:pl-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">
                Target Timeline
              </p>
              <p className="font-display text-sm font-bold text-text-primary">
                {timeline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#17357d] via-[#14499b] to-[#0e7490] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-opacity hover:opacity-95"
            >
              <Mail className="h-4 w-4" />
              Send via Email App
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              Send on WhatsApp
            </a>
            <button
              type="button"
              onClick={handleCopyBrief}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border-strong bg-surface px-4 py-2.5 text-xs font-semibold text-text-primary transition-colors hover:bg-bg"
            >
              {copied ? (
                <Check className="h-4 w-4 text-emerald-600" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              {copied ? "Copied Brief" : "Copy Brief"}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-text-muted">
            <span>Direct email: {siteConfig.contact.email}</span>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setStep(1);
              }}
              className="cursor-pointer font-semibold text-accent hover:underline"
            >
              Edit or submit another inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="overflow-hidden rounded-2xl border border-[#17357d]/15 bg-surface shadow-[0_24px_60px_-20px_rgba(11,22,44,0.12)]"
    >
      <div className="h-1 w-full bg-gradient-to-r from-[#17357d] via-[#0e74d1] to-[#1de1f7]" />

      <div className="space-y-6 p-6 sm:p-8">
        {/* Clean Stepper Header */}
        <div className="border-b border-border pb-5">
          <ol className="grid grid-cols-3 gap-2 sm:gap-3">
            {stepMeta.map((item) => {
              const isCurrent = step === item.step;
              const isDone = step > item.step;
              return (
                <li key={item.step}>
                  <button
                    type="button"
                    disabled={item.step > step}
                    aria-current={isCurrent ? "step" : undefined}
                    onClick={() => {
                      if (item.step < step) setStep(item.step);
                    }}
                    className={`flex w-full items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-all sm:gap-2.5 sm:px-3 ${
                      isCurrent
                        ? "border-[#14499b]/35 bg-[#14499b]/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]"
                        : isDone
                          ? "cursor-pointer border-accent-2/30 bg-bg/70 hover:border-accent"
                          : "cursor-default border-border bg-bg/40"
                    }`}
                  >
                    <span
                      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-colors ${
                        isCurrent
                          ? "bg-gradient-to-br from-[#17357d] to-[#0e7490] text-white"
                          : isDone
                            ? "bg-accent-2 text-white"
                            : "bg-border/80 text-text-muted"
                      }`}
                    >
                      {isDone ? <Check className="h-3.5 w-3.5" /> : item.step}
                    </span>
                    <span
                      className={`whitespace-nowrap text-[11px] font-semibold sm:truncate sm:text-xs ${
                        isCurrent
                          ? "text-text-primary"
                          : isDone
                            ? "text-accent"
                            : "text-text-muted"
                      }`}
                    >
                      <span className="sm:hidden">{item.shortTitle}</span>
                      <span className="hidden sm:inline">{item.title}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Step 1: What They Need */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl font-bold tracking-tight text-text-primary">
                What do you need help with?
              </h2>
              <p className="text-sm text-text-secondary">
                Choose the closest track—you can refine scope details in Step 3.
              </p>
            </div>

            <div
              role="radiogroup"
              aria-label="What do you need help with"
              className="grid gap-3.5 sm:grid-cols-2"
            >
              {needOptions.map((option) => {
                const Icon = option.icon;
                const active = selectedNeed === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelectedNeed(option.id)}
                    className={`group flex cursor-pointer flex-col justify-between gap-4 rounded-xl border p-4.5 text-left transition-all duration-200 ${
                      active
                        ? "border-accent bg-gradient-to-br from-[#14499b]/[0.07] via-surface to-[#0891b2]/[0.05] shadow-[0_8px_20px_-10px_rgba(20,73,155,0.28)] ring-1 ring-accent/25"
                        : "border-border bg-bg/50 hover:border-[#14499b]/35 hover:bg-surface hover:shadow-xs"
                    }`}
                  >
                    <div className="flex w-full items-start justify-between gap-3">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors ${
                          active
                            ? "bg-gradient-to-br from-[#17357d] to-[#0e7490] text-white shadow-xs"
                            : "border border-border bg-surface text-accent group-hover:border-[#14499b]/25"
                        }`}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                          active
                            ? "bg-accent/10 text-accent"
                            : "bg-surface text-text-muted ring-1 ring-border"
                        }`}
                      >
                        {active && <Check className="h-3 w-3" />}
                        {option.tag}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="block font-display text-sm font-bold text-text-primary sm:text-[15px]">
                        {option.label}
                      </span>
                      <p className="text-xs leading-relaxed text-text-secondary">
                        {option.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-end border-t border-border pt-5">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-[#17357d] via-[#14499b] to-[#0e7490] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_18px_-6px_rgba(20,73,155,0.45)] ring-1 ring-inset ring-white/15 transition-all hover:-translate-y-0.5 hover:opacity-95"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Estimated Budget */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#14499b]/15 bg-[#14499b]/[0.05] px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                Track: {activeNeedOption.label}
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-text-primary">
                What is your estimated budget?
              </h2>
              <p className="text-sm text-text-secondary">
                A ballpark range helps us structure the right milestones and team.
              </p>
            </div>

            <div
              role="radiogroup"
              aria-label="Estimated budget"
              className="grid gap-3 sm:grid-cols-2"
            >
              {budgetOptions.map((option) => {
                const active = budget === option.label;
                return (
                  <button
                    key={option.label}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setBudget(option.label)}
                    className={`flex cursor-pointer flex-col gap-1 rounded-xl border p-4 text-left transition-all ${
                      active
                        ? "border-accent bg-gradient-to-br from-[#14499b]/[0.07] via-surface to-[#0891b2]/[0.05] shadow-[0_8px_20px_-10px_rgba(20,73,155,0.28)] ring-1 ring-accent/25"
                        : "border-border bg-bg/50 hover:border-[#14499b]/35 hover:bg-surface"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-base font-bold text-text-primary">
                        {option.label}
                      </span>
                      <span
                        className={`inline-flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                          active
                            ? "border-accent bg-accent text-white"
                            : "border-border-strong bg-surface"
                        }`}
                      >
                        {active && <Check className="h-3 w-3" />}
                      </span>
                    </div>
                    <span className="text-xs text-text-secondary">
                      {option.hint}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border-strong bg-bg px-4 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-elevated"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-[#17357d] via-[#14499b] to-[#0e7490] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_18px_-6px_rgba(20,73,155,0.45)] ring-1 ring-inset ring-white/15 transition-all hover:-translate-y-0.5 hover:opacity-95"
              >
                Continue to Brief
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Timeline & Project Brief */}
        {step === 3 && (
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-[#14499b]/15 bg-[#14499b]/[0.05] px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                  {activeNeedOption.label}
                </span>
                <span className="inline-flex items-center rounded-full border border-border bg-bg px-2.5 py-0.5 text-[11px] font-semibold text-text-primary">
                  {budget}
                </span>
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-text-primary">
                Timeline &amp; Project Brief
              </h2>
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-semibold text-text-secondary">
                Target Launch Timeline
              </span>
              <div
                role="radiogroup"
                aria-label="Target launch timeline"
                className="flex flex-wrap gap-2"
              >
                {timelineOptions.map((option) => {
                  const active = timeline === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setTimeline(option)}
                      className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                        active
                          ? "border-accent bg-accent text-white shadow-xs"
                          : "border-border bg-bg/70 text-text-secondary hover:border-[#14499b]/35 hover:text-text-primary"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="text-xs font-semibold text-text-secondary"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-border bg-bg/60 px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted transition-colors focus:border-accent focus:bg-surface focus:outline-none focus:ring-2 focus:ring-accent/15"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="text-xs font-semibold text-text-secondary"
                >
                  Work Email *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full rounded-xl border border-border bg-bg/60 px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted transition-colors focus:border-accent focus:bg-surface focus:outline-none focus:ring-2 focus:ring-accent/15"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-company"
                className="text-xs font-semibold text-text-secondary"
              >
                Company / Brand Name
              </label>
              <input
                id="contact-company"
                name="company"
                type="text"
                autoComplete="organization"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Startup or Company Name"
                className="w-full rounded-xl border border-border bg-bg/60 px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted transition-colors focus:border-accent focus:bg-surface focus:outline-none focus:ring-2 focus:ring-accent/15"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="text-xs font-semibold text-text-secondary"
              >
                Project or Campaign Brief *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share what you want to build, your target audience, ad channels, or key launch goals..."
                className="w-full rounded-xl border border-border bg-bg/60 px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted transition-colors focus:border-accent focus:bg-surface focus:outline-none focus:ring-2 focus:ring-accent/15"
              />
            </div>

            {status === "error" && errorText && (
              <p
                role="alert"
                className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-600"
              >
                {errorText}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border-strong bg-bg px-4 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-elevated"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-[#17357d] via-[#14499b] to-[#0e7490] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_18px_-6px_rgba(20,73,155,0.45)] ring-1 ring-inset ring-white/15 transition-all hover:-translate-y-0.5 hover:opacity-95 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {status === "submitting" ? "Preparing..." : "Submit Project Brief"}
              </button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
