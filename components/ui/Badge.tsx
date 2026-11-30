import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const tones = {
  yolk: "bg-yolk text-ink",
  lime: "bg-lime text-lime-ink",
  sky: "bg-sky text-sky-ink",
  peach: "bg-peach text-peach-ink",
  sand: "bg-sand-soft text-ink",
} as const;

/** Small rounded label, e.g. "Coming soon" or "Published". */
export function Badge({ tone = "yolk", children, className }: { tone?: keyof typeof tones; children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex h-6 items-center rounded-full px-2.5 text-xs", tones[tone], className)}>{children}</span>
  );
}
