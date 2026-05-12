import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const variants = {
  primary: "bg-maroon text-white hover:bg-burgundy shadow-[0_14px_30px_rgba(92,20,36,0.22)]",
  secondary: "bg-gold text-charcoal hover:bg-[#d8bd80]",
  outline: "border border-gold/70 text-white hover:bg-gold hover:text-charcoal",
  ghost: "text-maroon hover:bg-maroon/8",
};

export function Button({ children, href, variant = "primary", className, ...props }: ButtonProps) {
  const classes = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 px-6 text-sm font-semibold uppercase tracking-[0.18em] transition duration-300",
    variants[variant],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
