"use client";

import { useId, useState } from "react";
import type { Faq as FaqItem } from "@/lib/content";
import { cn } from "@/lib/cn";

/**
 * Accordion. Every answer is in the server HTML (good for search and
 * find-in-page); closed answers collapse with a CSS grid-rows transition
 * and are made inert so keyboard and screen readers skip them.
 */
export function Faq({ items, defaultOpen = 0 }: { items: FaqItem[]; defaultOpen?: number }) {
  const [open, setOpen] = useState<number>(defaultOpen);
  const base = useId();

  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${base}-q${i}`;
        const panelId = `${base}-a${i}`;
        return (
          <li key={item.q}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-6 rounded-[14px] border border-line bg-white px-4.5 py-4 text-left text-base text-ink transition-colors hover:border-line-strong md:px-6.5 md:py-5.5 md:text-[19px]"
              >
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className="relative grid size-8 flex-none place-items-center rounded-full bg-sand"
                >
                  <span className="absolute h-px w-3 bg-ink" />
                  <span
                    className={cn(
                      "absolute h-3 w-px bg-ink transition-transform duration-300 motion-reduce:transition-none",
                      isOpen && "scale-y-0",
                    )}
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              inert={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows] duration-300 ease-out-soft motion-reduce:transition-none",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <p className="mx-4.5 mt-3 mb-4.5 text-base leading-normal text-ink-soft md:mx-6.5 md:text-[17px]">
                  {item.a}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
