"use client";

import { AnimatePresence, m } from "framer-motion";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/icons/Icon";
import { ButtonA, ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/site/Logo";
import { nav, site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on Escape and return focus to the menu button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Close if the window grows past the breakpoint where the full nav shows.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-md supports-[backdrop-filter]:bg-paper/85">
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-6 px-5 sm:px-7 lg:px-10">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-6.5 text-base">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center text-ink transition-colors hover:text-tomato">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ButtonA href={site.login} variant="outline" size="md" className="h-11 max-md:hidden">
            Log in
          </ButtonA>
          <ButtonLink href="/demo" size="md" className="h-11 max-sm:hidden">
            Book a demo
          </ButtonLink>
          <button
            ref={toggleRef}
            type="button"
            className="-mr-2 grid size-11 place-items-center rounded-full text-ink hover:bg-sand lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} size={22} />
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id={menuId}
            ref={panelRef}
            key="menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full border-b border-line bg-paper shadow-soft lg:hidden"
          >
            <nav aria-label="Main mobile" className="px-5 pt-2 pb-6 sm:px-7">
              <ul className="divide-y divide-line">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-13 items-center text-xl text-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a href={site.whatsapp} className="flex min-h-13 items-center text-xl text-ink">
                    Message us on WhatsApp
                  </a>
                </li>
                <li className="md:hidden">
                  <a href={site.login} className="flex min-h-13 items-center text-xl text-ink">
                    Log in
                  </a>
                </li>
              </ul>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
