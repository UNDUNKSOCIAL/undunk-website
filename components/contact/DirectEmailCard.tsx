"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";

interface DirectEmailCardProps {
  email: string;
}

export function DirectEmailCard({ email }: DirectEmailCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <div className="flex min-w-0 items-center justify-between gap-2.5 rounded-xl border border-border bg-bg/70 p-3 transition-colors hover:border-[#14499b]/30 hover:bg-surface sm:gap-3 sm:p-3.5">
      <a
        href={`mailto:${email}`}
        className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3.5"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#14499b]/15 bg-[#14499b]/[0.08] text-accent">
          <Mail className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-text-muted">
            Business Email
          </div>
          <div className="truncate text-sm font-semibold text-text-primary transition-colors hover:text-accent">
            {email}
          </div>
        </div>
      </a>

      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Email copied" : "Copy email address"}
        className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-border bg-surface px-2.5 text-[11px] font-semibold text-text-secondary transition-colors hover:border-[#14499b]/30 hover:text-accent"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-600" />
            <span className="text-emerald-700">Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            <span>Copy</span>
          </>
        )}
      </button>
    </div>
  );
}
