import Link from "next/link";
import { cn } from "@/lib/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("font-display text-[28px] leading-none font-normal text-ink", className)}
      aria-label="baysics home"
    >
      baysics.
    </Link>
  );
}
