export type AccentTone = "indigo" | "cyan" | "emerald" | "violet";

export const accentMap: Record<
  AccentTone,
  {
    badge: string;
    iconBg: string;
    iconText: string;
    dot: string;
    borderHover: string;
  }
> = {
  indigo: {
    badge: "bg-[#14499b]/8 text-[#14499b] border-[#14499b]/20",
    iconBg: "bg-[#14499b]/8 border-[#14499b]/15",
    iconText: "text-[#14499b]",
    dot: "bg-[#14499b]",
    borderHover: "hover:border-[#14499b]/35",
  },
  cyan: {
    badge: "bg-cyan-500/10 text-cyan-700 border-cyan-500/25",
    iconBg: "bg-cyan-500/10 border-cyan-500/20",
    iconText: "text-cyan-600",
    dot: "bg-cyan-500",
    borderHover: "hover:border-cyan-500/40",
  },
  emerald: {
    badge: "bg-sky-500/10 text-sky-700 border-sky-500/25",
    iconBg: "bg-sky-500/10 border-sky-500/20",
    iconText: "text-sky-600",
    dot: "bg-sky-500",
    borderHover: "hover:border-sky-500/40",
  },
  violet: {
    badge: "bg-blue-600/10 text-blue-700 border-blue-600/20",
    iconBg: "bg-blue-600/10 border-blue-600/20",
    iconText: "text-blue-700",
    dot: "bg-blue-600",
    borderHover: "hover:border-blue-500/40",
  },
};
