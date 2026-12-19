import {
  Bot,
  Layers,
  Palette,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";

const iconRegistry: Record<ServiceItem["iconName"], typeof Rocket> = {
  Rocket,
  Layers,
  TrendingUp,
  Search,
  Palette,
  Bot,
  ShoppingBag,
  ShieldCheck,
};

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: ServiceItem["iconName"];
  className?: string;
}) {
  const IconComponent = iconRegistry[name] ?? Rocket;
  return <IconComponent className={className} />;
}
