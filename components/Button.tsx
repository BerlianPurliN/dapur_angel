import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-white hover:bg-brand-dark shadow-sm shadow-brand/20",
  secondary:
    "bg-white text-ink ring-1 ring-black/10 hover:bg-cream-deep",
  ghost: "text-brand hover:bg-brand-light",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:opacity-60";

function classes(variant: Variant, size: Size, className: string) {
  return `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;
}

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

/** Tautan internal bergaya tombol (Next.js Link). */
export function ButtonLink({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: CommonProps & ComponentProps<typeof Link>) {
  return (
    <Link className={classes(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}

/** Tautan eksternal bergaya tombol (anchor biasa, mis. WhatsApp). */
export function ButtonAnchor({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: CommonProps & ComponentProps<"a">) {
  return (
    <a className={classes(variant, size, className)} {...props}>
      {children}
    </a>
  );
}
