import Image from "next/image";

import { cn } from "@/lib/validation";

type BrandMarkProps = {
  className?: string;
  compact?: boolean;
  light?: boolean;
};

export function BrandMark({
  className,
  compact = false,
  light = false,
}: BrandMarkProps) {
  const textColor = light ? "text-white" : "text-[var(--color-text-primary)]";
  const detailColor = light
    ? "text-white/75"
    : "text-[var(--color-text-secondary)]";

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Image
        src="/brand/anchored-in-abundance-logo.svg"
        alt="Anchored in Abundance logo"
        width={48}
        height={48}
        className="h-12 w-12 shrink-0"
      />
      <div className="min-w-0">
        <p
          className={cn(
            "font-heading text-2xl leading-none tracking-[0.04em]",
            textColor,
          )}
        >
          Anchored in Abundance
        </p>
        {!compact ? (
          <p className={cn("mt-1 text-[0.7rem] uppercase tracking-[0.34em]", detailColor)}>
            Healing, identity, and purpose
          </p>
        ) : null}
      </div>
    </div>
  );
}
