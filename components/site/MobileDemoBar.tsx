"use client";

import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";

/** Phone only: keeps the one primary action within thumb reach. Hidden on the demo page itself. */
export function MobileDemoBar() {
  const path = usePathname();
  if (path?.startsWith("/demo")) return null;
  return (
    <aside
      aria-label="Book a demo"
      className="sticky bottom-0 z-30 border-t border-line bg-paper/95 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md sm:hidden"
    >
      <ButtonLink href="/demo" className="w-full">
        Book a 30-minute demo
      </ButtonLink>
    </aside>
  );
}
