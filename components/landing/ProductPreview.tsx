"use client";

import { AnimatePresence, m } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import {
  desktopScreens,
  phoneScreens,
  type DesktopKey,
  type PhoneKey,
} from "@/lib/content";
import { cn } from "@/lib/cn";

const panelTone = {
  blue: "bg-blue",
  agave: "bg-agave",
  tomato: "bg-tomato",
} as const;

type Props = {
  /** Short name for the button group, e.g. "recipes". Must be unique on the page. */
  name: string;
  tone: keyof typeof panelTone;
  screens: DesktopKey[];
  phone?: PhoneKey;
};

const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.25 },
};

/**
 * Real product screens. Visitors switch screens with the "Try it" buttons
 * (toggle buttons with aria-pressed) and with the tab bar on the phone.
 */
export function ProductPreview({ name, tone, screens, phone }: Props) {
  const [desk, setDesk] = useState<DesktopKey>(screens[0]);
  const [ph, setPh] = useState<PhoneKey | undefined>(phone);
  const current = desktopScreens[desk];
  const phoneKeys = Object.keys(phoneScreens) as PhoneKey[];

  return (
    <div
      className={cn(
        "relative flex flex-col items-stretch rounded-card p-4.5 sm:p-8 xl:min-h-[520px] xl:flex-row xl:items-center xl:p-14",
        panelTone[tone],
        phone && "max-md:items-center max-md:py-7 md:mb-6 xl:mb-0",
      )}
    >
      <div className={cn("flex w-full flex-col gap-3.5", phone && "max-md:hidden")}>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="pr-1 text-sm text-white">Try it:</span>
          <div role="group" aria-label={`Try the ${name} preview`} className="flex min-w-0 flex-wrap gap-1.5">
            {screens.map((key) => {
              const on = key === desk;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setDesk(key)}
                  className={cn(
                    "h-11 rounded-full border px-4.5 text-sm transition-colors",
                    on
                      ? "border-white bg-white text-ink"
                      : "border-white/45 bg-black/28 text-white hover:bg-black/42",
                  )}
                >
                  {desktopScreens[key].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="overflow-hidden rounded-xl bg-white shadow-pop ring-1 ring-black/5">
          <div className="flex h-8 items-center gap-1.75 bg-sand-soft px-3.5" aria-hidden="true">
            <i className="size-2.5 rounded-full bg-window-dot" />
            <i className="size-2.5 rounded-full bg-window-dot" />
            <i className="size-2.5 rounded-full bg-window-dot" />
            <span className="ml-3 text-sm text-ink-muted">baysics</span>
          </div>
          <div className="relative aspect-[1800/975] bg-white">
            <AnimatePresence initial={false}>
              <m.div key={desk} className="absolute inset-0" {...fade}>
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="(min-width: 1280px) 620px, (min-width: 1024px) 52vw, 92vw"
                  className="object-cover object-top"
                />
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {ph && (
        <div className="relative w-[200px] self-center overflow-hidden rounded-card border-[6px] border-ink-deep bg-ink-deep shadow-pop md:-mt-[150px] md:-mr-2 md:-mb-6 md:w-[170px] md:self-end xl:absolute xl:-right-6.5 xl:-bottom-8.5 xl:m-0 xl:w-[200px] xl:border-[7px]">
          <div className="relative aspect-[780/1688]">
            <AnimatePresence initial={false}>
              <m.div key={ph} className="absolute inset-0" {...fade}>
                <Image
                  src={phoneScreens[ph].src}
                  alt={phoneScreens[ph].alt}
                  fill
                  sizes="200px"
                  className="object-cover"
                />
              </m.div>
            </AnimatePresence>
          </div>
          <div role="group" aria-label={`Phone tabs for the ${name} preview`} className="absolute inset-x-0 bottom-0 flex h-[16%] max-md:hidden">
            {phoneKeys.map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={key === ph}
                aria-label={`Phone: ${phoneScreens[key].label}`}
                onClick={() => setPh(key)}
                className="flex-1 transition-colors hover:bg-tomato/15"
              />
            ))}
          </div>
        </div>
      )}
      {ph && (
        <div role="group" aria-label={`Phone screens for the ${name} preview`} className="mt-4 flex flex-wrap justify-center gap-1.5 md:hidden">
          {phoneKeys.map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={key === ph}
              onClick={() => setPh(key)}
              className={cn(
                "h-11 rounded-full border px-4.5 text-sm transition-colors",
                key === ph ? "border-white bg-white text-ink" : "border-white/45 bg-black/28 text-white",
              )}
            >
              {phoneScreens[key].label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
