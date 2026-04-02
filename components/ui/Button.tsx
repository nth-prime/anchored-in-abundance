import Link from "next/link";

import { cn } from "@/lib/validation";

type ButtonProps = {
  href?: string;
  type?: "button" | "submit";
  variant?: "primary" | "secondary";
  className?: string;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const baseStyles =
  "inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-[0.02em] transition duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]";

const variants = {
  primary:
    "bg-[var(--color-accent)] text-[#251c11] shadow-[0_18px_32px_-22px_rgba(91,60,18,0.75)] hover:-translate-y-px hover:bg-[var(--color-accent-hover)]",
  secondary:
    "border border-[rgba(255,255,255,0.32)] bg-white/10 text-white hover:-translate-y-px hover:bg-white/16",
};

export function Button({
  href,
  type = "button",
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(baseStyles, variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
