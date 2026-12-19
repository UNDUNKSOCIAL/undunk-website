interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as = "h2",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center items-center" : "items-start text-left";
  const HeadingTag = as;

  return (
    <div className={`flex max-w-2xl flex-col gap-2.5 ${alignment}`}>
      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-2">
        {eyebrow}
      </span>
      <HeadingTag className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
        {title}
      </HeadingTag>
      {description && (
        <p className="text-base leading-relaxed text-text-secondary">
          {description}
        </p>
      )}
    </div>
  );
}
