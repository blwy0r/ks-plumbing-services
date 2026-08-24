import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { site } from "@/data/site";
import { PhoneIcon } from "@/components/icons";

type Variant = "primary" | "secondary" | "ghost" | "onDark";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-md font-semibold tracking-[-0.01em] transition duration-200 ease-out select-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-600 text-white shadow-[0_1px_0_rgba(255,255,255,0.18)_inset,0_10px_24px_-12px_rgba(8,120,185,0.9)] hover:bg-brand-700 active:translate-y-px",
  secondary:
    "bg-white text-navy-950 ring-1 ring-line hover:ring-navy-600/40 hover:bg-warm active:translate-y-px",
  ghost:
    "text-navy-950 ring-1 ring-navy-950/15 hover:ring-navy-950/40 hover:bg-navy-950/[0.03] active:translate-y-px",
  onDark:
    "bg-white/10 text-white ring-1 ring-white/25 backdrop-blur-sm hover:bg-white/18 hover:ring-white/45 active:translate-y-px",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-3 text-[0.9375rem]",
  lg: "px-6 py-3.5 text-base md:px-7 md:py-4 md:text-[1.0625rem]",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "children" | "className">;

export function CTAButton({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...rest
}: ButtonLinkProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  // Telephone links must be plain anchors — they leave the app.
  if (href.startsWith("tel:") || href.startsWith("http")) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}

/**
 * The primary call to action across the whole site. The number is the one
 * published by the business — 087 690 3590 — and nothing else.
 */
export function CallButton({
  size = "md",
  variant = "primary",
  className = "",
  label,
}: {
  size?: Size;
  variant?: Variant;
  className?: string;
  label?: string;
}) {
  return (
    <CTAButton href={site.phoneHref} variant={variant} size={size} className={className}>
      <PhoneIcon className="size-[1.15em] shrink-0" />
      <span>{label ?? `Call ${site.phoneDisplay}`}</span>
    </CTAButton>
  );
}
