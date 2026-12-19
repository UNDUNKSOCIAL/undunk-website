import type { ReactNode } from "react";
import { accentMap, type AccentTone } from "./AccentStyles";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  accent?: AccentTone;
}

export function SpotlightCard({
  children,
  className = "",
  accent = "indigo",
}: SpotlightCardProps) {
  const styleAccent = accentMap[accent];

  return (
    <div
      className={`rounded-2xl border border-border bg-surface shadow-xs transition-all duration-200 hover:shadow-md ${styleAccent.borderHover} ${className}`}
    >
      {children}
    </div>
  );
}
