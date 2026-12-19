import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  href?: string;
  compact?: boolean;
  variant?: "horizontal" | "stacked";
  size?: "sm" | "md" | "lg";
}

const fullHeights = {
  sm: "h-8 w-auto",
  md: "h-10 w-auto",
  lg: "h-11 w-auto md:h-10 lg:h-[50px]",
} as const;

const markHeights = {
  sm: "h-7 w-auto",
  md: "h-9 w-auto",
  lg: "h-11 w-auto lg:h-12",
} as const;

export function BrandLogo({
  href = "/",
  compact = false,
  variant = "horizontal",
  size = "md",
}: BrandLogoProps) {
  const content =
    variant === "stacked" ? (
      <span className="inline-flex items-center select-none">
        <Image
          src="/brand/undunk-logo-full.png"
          alt="UNDUNK"
          width={1648}
          height={480}
          priority
          className="h-16 w-auto object-contain"
        />
      </span>
    ) : compact ? (
      <span className="inline-flex items-center group select-none">
        <Image
          src="/brand/undunk-mark.png"
          alt="UNDUNK"
          width={314}
          height={480}
          priority
          className={`shrink-0 object-contain transition-transform duration-200 group-hover:scale-105 ${markHeights[size]}`}
        />
      </span>
    ) : (
      <span className="inline-flex items-center group select-none">
        <Image
          src="/brand/undunk-logo-full.png"
          alt="UNDUNK"
          width={1648}
          height={480}
          priority
          className={`shrink-0 object-contain transition-transform duration-200 group-hover:scale-[1.02] ${fullHeights[size]}`}
        />
      </span>
    );

  if (!href) return content;

  return (
    <Link href={href} aria-label="UNDUNK Home" className="inline-flex shrink-0 items-center focus:outline-none">
      {content}
    </Link>
  );
}
