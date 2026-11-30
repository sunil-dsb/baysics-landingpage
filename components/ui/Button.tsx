import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icon } from "@/components/icons/Icon";
import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-tomato text-white hover:bg-tomato-dark",
  outline: "border-ink text-ink hover:bg-ink hover:text-white",
  white: "bg-white text-ink hover:bg-cream",
  ghost: "border-white/60 text-white hover:bg-white/12",
} as const;

const sizes = {
  md: "h-12.5 px-5.5 text-[15px]",
  sm: "h-10 px-4 text-[15px]",
  lg: "h-13 px-6 text-base",
} as const;

export type ButtonStyle = { variant?: keyof typeof variants; size?: keyof typeof sizes; arrow?: boolean };

export function buttonClass({ variant = "primary", size = "md" }: ButtonStyle = {}) {
  return cn(
    "group inline-flex items-center justify-center gap-2.5 rounded-full border border-transparent whitespace-nowrap",
    "transition-[background-color,color,transform] duration-200 ease-out-soft hover:-translate-y-px motion-reduce:transform-none",
    "disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    sizes[size],
  );
}

function Arrow() {
  return (
    <Icon
      name="arrow"
      size={18}
      className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
    />
  );
}

type LinkButtonProps = ButtonStyle & Omit<ComponentProps<typeof Link>, "className"> & { className?: string; children: ReactNode };

export function ButtonLink({ variant, size, arrow, className, children, ...rest }: LinkButtonProps) {
  return (
    <Link className={cn(buttonClass({ variant, size }), className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

type ExternalProps = ButtonStyle & ComponentProps<"a">;

export function ButtonA({ variant, size, arrow, className, children, ...rest }: ExternalProps) {
  return (
    <a className={cn(buttonClass({ variant, size }), className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </a>
  );
}

type NativeProps = ButtonStyle & ComponentProps<"button">;

export function Button({ variant, size, arrow, className, children, type = "button", ...rest }: NativeProps) {
  return (
    <button type={type} className={cn(buttonClass({ variant, size }), className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}
