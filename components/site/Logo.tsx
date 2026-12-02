import Link from "next/link";
import { cn } from "@/lib/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex min-h-11 items-center font-display text-h4 leading-none font-normal text-ink", className)}
      aria-label="baysics home"
    >
      baysics.
    </Link>
  );
}
