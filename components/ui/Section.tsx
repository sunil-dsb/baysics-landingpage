import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

const tones = {
  paper: "bg-paper",
  white: "bg-white",
  ink: "bg-ink text-cream",
} as const;

type SectionProps = ComponentProps<"section"> & { tone?: keyof typeof tones };

/** Page section with the shared vertical rhythm. */
export function Section({ tone = "paper", className, ...rest }: SectionProps) {
  return (
    <section
      className={cn(tones[tone], "px-5 py-18 sm:px-7 md:py-24 lg:px-10 lg:py-32", className)}
      {...rest}
    />
  );
}

export function Container({ className, ...rest }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-site", className)} {...rest} />;
}

type HeadingProps = {
  id?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "center" | "left";
  className?: string;
};

/** Section heading pair: display H2 and a lead paragraph. */
export function SectionHeading({ id, title, lead, align = "center", className }: HeadingProps) {
  const centered = align === "center";
  return (
    <div className={cn(centered && "text-center", className)}>
      <h2 id={id} className="font-display text-h2 text-balance-safe">
        {title}
      </h2>
      {lead && (
        <p className={cn("mt-4.5 max-w-xl text-lead text-ink-soft", centered && "mx-auto")}>{lead}</p>
      )}
    </div>
  );
}
