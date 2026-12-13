import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "solid" | "outline" | "ghost" | "light";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 rounded-xs disabled:opacity-45 disabled:pointer-events-none whitespace-nowrap";

const variants: Record<Variant, string> = {
  solid:
    "bg-brand-700 text-white hover:bg-brand-800 active:bg-brand-900 shadow-[0_1px_0_0_rgba(0,0,0,.05)]",
  outline:
    "border border-ink-900/20 text-ink-900 hover:border-ink-900/50 hover:bg-ink-900/[0.03]",
  ghost: "text-ink-700 hover:text-ink-900 hover:bg-ink-900/[0.04]",
  light: "bg-white text-ink-900 hover:bg-sand-50 border border-white/0",
};

const sizes: Record<Size, string> = {
  sm: "text-[0.8125rem] px-3.5 h-9",
  md: "text-sm px-5 h-11",
  lg: "text-[0.9375rem] px-7 h-13",
};

type Props = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
};

export function Button({
  variant = "solid",
  size = "md",
  className = "",
  children,
  ...rest
}: Props & ComponentPropsWithoutRef<"button">) {
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...rest}>
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "solid",
  size = "md",
  className = "",
  children,
}: Props & { href: string }) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </Link>
  );
}
