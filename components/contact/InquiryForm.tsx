"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Copy, Mail, MessageCircle, Send } from "lucide-react";
import { siteConfig } from "@/data/site";
import { servicesData } from "@/data/services";

const focusScopes = [
  "Custom Digital Product Development",
  "All-Types Advertising & Paid Media",
  "Social Media, SEO & Marketing",
  "Brand Identity, UI/UX & Creatives",
  "SaaS, AI & Ongoing Retainers",
];

const budgetOptions = [
  "< $3k",
  "$3k – $10k",
  "$10k – $25k",
  "$25k+",
  "Monthly Retainer",
];

function resolveInitialFocus(serviceSlug: string | null): string {
  if (serviceSlug?.includes("advertising")) return "All-Types Advertising & Paid Media";
  if (serviceSlug?.includes("social") || serviceSlug?.includes("seo") || serviceSlug?.includes("marketing")) {
    return "Social Media, SEO & Marketing";
  }
  if (serviceSlug?.includes("brand") || serviceSlug?.includes("ui-ux")) {
    return "Brand Identity, UI/UX & Creatives";
  }
  if (serviceSlug?.includes("saas") || serviceSlug?.includes("ai") || serviceSlug?.includes("retainers")) {
    return "SaaS, AI & Ongoing Retainers";
  }
  return "Custom Digital Product Development";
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
  const serviceParam = searchParams.get("service");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [scope, setScope] = useState(() => resolveInitialFocus(serviceParam));
  const [budget, setBudget] = useState("$3k – $10k");
  const [message, setMessage] = useState(() => buildPrefillNote(serviceParam));
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted" | "error">("idle");
  const [errorText, setErrorText] = useState("");
  const [copied, setCopied] = useState(false);

  const formattedSummary = `Project Brief for UNDUNK Technologies Private Limited\nName: ${name}\nEmail: ${email}\nCompany: ${company || "N/A"}\nFocus: ${scope}\nBudget: ${budget}\n\nDetails:\n${message}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorText("Please fill in your name, email, and a short project brief.");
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
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `[UNDUNK Inquiry] ${scope} — ${name}`,
            from_name: name,
            email,
            company,
            scope,
            budget,
            message,
          }),
        });
        if (!res.ok) throw new Error("Submission failed");
      } catch {
        setErrorText("Could not submit online right now—use the Email or WhatsApp shortcuts below.");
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
      `[UNDUNK Project] ${scope} — ${name}`,
    )}&body=${encodeURIComponent(formattedSummary)}`;

    const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
      formattedSummary,
    )}`;

    return (
      <div className="rounded-2xl border border-[#14499b]/25 bg-surface p-7 space-y-5 shadow-xs">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#14499b]/10 text-accent">
          <Check className="h-5 w-5" />
        </div>
        <div className="space-y-2">
          <h3 className="font-display text-2xl font-bold text-text-primary">
            Brief Ready & Received
          </h3>
          <p className="text-sm leading-relaxed text-text-secondary">
            Thanks, <span className="font-semibold text-text-primary">{name}</span>! Your brief for{" "}
            <span className="font-semibold text-text-primary">{scope}</span> is prepared. You can
            also send it directly via email or WhatsApp for instant prioritization:
          </p>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
          >
            <Mail className="h-4 w-4" />
            Send via Email App
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-bg px-4 py-2.5 text-xs font-semibold text-text-primary transition-colors hover:bg-surface-elevated"
          >
            <MessageCircle className="h-4 w-4 text-accent-2" />
            Send on WhatsApp
          </a>
          <button
            type="button"
            onClick={handleCopyBrief}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-elevated px-4 py-2.5 text-xs font-semibold text-text-primary cursor-pointer"
          >
            {copied ? <Check className="h-4 w-4 text-accent-2" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied Brief" : "Copy Brief"}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-xs font-medium text-text-muted underline hover:text-text-primary cursor-pointer"
        >
          Edit or submit another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-6"
    >
      <div className="space-y-2">
        <span
          id="scope-group-label"
          className="block text-xs font-semibold uppercase tracking-wider text-text-muted"
        >
          What are we building or growing?
        </span>
        <div role="group" aria-labelledby="scope-group-label" className="flex flex-wrap gap-2">
          {focusScopes.map((item) => {
            const active = scope === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setScope(item)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? "border-accent bg-accent text-white"
                    : "border-border bg-bg text-text-secondary hover:border-border-strong hover:text-text-primary"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="text-xs font-medium text-text-secondary">
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="text-xs font-medium text-text-secondary">
            Work Email *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="contact-company" className="text-xs font-medium text-text-secondary">
            Company / Brand Name
          </label>
          <input
            id="contact-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Stealth Startup or Brand"
            className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
          />
        </div>
        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-text-secondary">
            Estimated Budget
          </span>
          <div className="flex flex-wrap gap-1.5">
            {budgetOptions.map((option) => {
              const active = budget === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setBudget(option)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "border-accent bg-accent text-white"
                      : "border-border bg-bg text-text-secondary hover:border-border-strong"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="text-xs font-medium text-text-secondary">
          Project or Product Goals *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what product you want to build, which SaaS service you need, or your marketing growth targets..."
          className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
        />
      </div>

      {status === "error" && errorText && (
        <p role="alert" className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-500">
          {errorText}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <p className="text-xs text-text-muted">
          {siteConfig.contact.responseTime} • Zero obligation
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60 cursor-pointer"
        >
          <Send className="h-4 w-4" />
          {status === "submitting" ? "Preparing..." : "Send Project Inquiry"}
        </button>
      </div>
    </form>
  );
}
