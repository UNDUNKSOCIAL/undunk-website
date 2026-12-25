import {
  Bot,
  Globe,
  Layers,
  Megaphone,
  Palette,
  Printer,
  Search,
  Smartphone,
  TrendingUp,
  Video,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";

const iconRegistry: Record<ServiceItem["iconName"], typeof Globe> = {
  Globe,
  Smartphone,
  Layers,
  Bot,
  Palette,
  TrendingUp,
  Video,
  Megaphone,
  Search,
  Printer,
};

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: ServiceItem["iconName"];
  className?: string;
}) {
  const IconComponent = iconRegistry[name] ?? Globe;
  return <IconComponent className={className} />;
}
