"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/icons/Icon";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

/** Time each moment stays on screen: long enough to play its whole process. */
const INTERVAL = 4800;
const ease = [0.2, 0.8, 0.2, 1] as const;

/* ---------- small animation helpers (each replays when its card mounts) ---------- */

function In({ d = 0, className, children }: { d?: number; className?: string; children: ReactNode }) {
  return (
    <m.span
      className={cn("block", className)}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: d, ease }}
    >
      {children}
    </m.span>
  );
}

function Pop({ d = 0, className, children }: { d?: number; className?: string; children: ReactNode }) {
  return (
    <m.span
      className={cn("inline-block", className)}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: [0.6, 1.08, 1] }}
      transition={{ duration: 0.4, delay: d, ease }}
    >
      {children}
    </m.span>
  );
}

/** Replaces one label with another at time `d`. */
function Swap({ d, from, to, className }: { d: number; from: ReactNode; to: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-grid", className)}>
      <m.span
        className="col-start-1 row-start-1"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.2, delay: d }}
      >
        {from}
      </m.span>
      <m.span
        className="col-start-1 row-start-1"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: d + 0.05, ease }}
      >
        {to}
      </m.span>
    </span>
  );
}

function Fill({ d, t, className }: { d: number; t: number; className?: string }) {
  return (
    <m.span
      className={cn("block h-full origin-left rounded bg-agave", className)}
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: t, delay: d, ease: [0.3, 0.6, 0.3, 1] }}
    />
  );
}

/** Pointer that glides to the button and clicks it. */
function Cursor({ d = 0.4 }: { d?: number }) {
  return (
    <m.svg
      width="34"
      height="34"
      viewBox="0 0 24 24"
      className="absolute -right-4.5 -bottom-5.5"
      initial={{ x: 70, y: 46 }}
      animate={{ x: [70, 0, 0, 0], y: [46, 0, 0, 0], scale: [1, 1, 0.8, 1] }}
      transition={{ duration: 1.1, delay: d, times: [0, 0.5, 0.62, 0.75], ease: "easeInOut" }}
    >
      <path d="M5 3l14 8-6 1.5L10 19z" className="fill-white stroke-ink-deep" strokeWidth="1.4" strokeLinejoin="round" />
    </m.svg>
  );
}

function Action({ children, done, cursorAt }: { children: ReactNode; done?: { at: number; label: string }; cursorAt?: number }) {
  return (
    <span className="relative mt-4 inline-flex h-10 items-center rounded-xl bg-ink px-4.5 text-sm text-white">
      {children}
      {done && (
        <m.span
          className="absolute inset-0 flex items-center justify-center gap-1.5 rounded-xl bg-agave"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25, delay: done.at }}
        >
          <Icon name="check" size={14} weight={3} />
          {done.label}
        </m.span>
      )}
      <Cursor d={cursorAt} />
    </span>
  );
}

/* ---------- the five moments ---------- */

function Card({ when, children, chat }: { when: string; children: ReactNode; chat?: boolean }) {
  return (
    <div className={cn(!chat && "rounded-panel bg-white p-5.5 pb-6 text-ui-ink shadow-pop")}>
      <span className={cn("-mt-1 mb-3 block text-sm", chat ? "mt-0 mb-2.5 ml-13 text-cream" : "text-ink-muted")}>
        {when}
      </span>
      {children}
    </div>
  );
}

function Title({ children, tag }: { children: ReactNode; tag?: ReactNode }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <b className="text-xl font-normal tracking-[-0.01em]">{children}</b>
      {tag}
    </div>
  );
}

const tag = "h-6.5 text-sm";
const avatars = ["/media/avatar-1.svg", "/media/avatar-2.svg", "/media/avatar-3.svg", "/media/avatar-4.svg"];

function Upload() {
  return (
    <Card when="Mon 9:00 AM · Owner uploads the binder">
      <Title tag={<span className="text-xl leading-none text-ink-muted">×</span>}>Upload your recipes</Title>
      <div className="rounded-xl border-[1.5px] border-dashed border-dash bg-dash-bg p-4.5 text-center">
        <In d={0.15} className="rounded-xl bg-white px-3.5 py-3 text-left shadow-ring">
          <span className="flex items-center gap-3">
            <span className="grid size-9.5 place-items-center rounded-xl bg-pdf text-xs text-white">PDF</span>
            <span className="flex-1">
              <b className="block text-base font-normal">Kitchen binder.pdf</b>
              <small className="text-xs text-ink-muted">2.4 MB · 38 pages</small>
            </span>
          </span>
          <span className="mt-2.5 block h-1.5 overflow-hidden rounded bg-sand">
            <Fill d={1.6} t={1.8} />
          </span>
        </In>
        <Action>
          <Swap d={1.45} from="Build my recipes" to="Building recipes…" />
        </Action>
      </div>
    </Card>
  );
}

function Ready() {
  return (
    <Card when="Mon 9:02 AM · baysics builds the recipe">
      <Title tag={<Pop d={1.5}><Badge tone="lime" className={tag}>Published</Badge></Pop>}>Recipe ready</Title>
      <div className="flex items-center gap-3.5">
        <m.span initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35, delay: 0.15 }}>
          <Image src="/images/dish-rajas.jpg" alt="" width={76} height={76} sizes="76px" className="size-19 rounded-xl object-cover" />
        </m.span>
        <span>
          <In d={0.3} className="text-base">Shrimp &amp; Corn Rajas</In>
          <In d={0.45} className="mt-1 text-sm text-ink-muted">5 steps · photos · 6-min video</In>
          <span className="mt-2 inline-flex gap-1.5">
            <Pop d={0.8}><Badge tone="sand" className={tag}>EN</Badge></Pop>
            <Pop d={0.95}><Badge tone="sand" className={tag}>ES</Badge></Pop>
            <Pop d={1.1}><Badge tone="peach" className={tag}>No nuts</Badge></Pop>
          </span>
        </span>
      </div>
    </Card>
  );
}

function Assign() {
  return (
    <Card when="Mon 9:05 AM · Owner assigns it">
      <Title tag={<Badge tone="sky" className={tag}>Due Friday</Badge>}>Assign training</Title>
      <p className="text-base text-ink-soft">
        Shrimp &amp; Corn Rajas → <b className="font-normal text-ui-ink">Grill station</b>
      </p>
      <div className="mt-3.5 flex items-center pl-2">
        {avatars.map((a, i) => (
          <Pop key={a} d={0.3 + i * 0.15} className="-ml-2">
            <Image src={a} alt="" width={30} height={30} unoptimized className="size-7.5 rounded-full border-2 border-white" />
          </Pop>
        ))}
        <m.span
          className="ml-2 text-sm text-ink-soft"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          +10 · 14 people
        </m.span>
      </div>
      <Action cursorAt={1.2} done={{ at: 2.35, label: "Assigned" }}>
        Assign to 14 people
      </Action>
    </Card>
  );
}

function Message() {
  return (
    <Card chat when="Fri 4:30 PM · Manager reminds the team">
      <div className="flex items-start gap-3">
        <Image src="/media/avatar-manager.svg" alt="" width={40} height={40} unoptimized className="size-10 rounded-full" />
        <span className="grid flex-1 items-start">
          <m.span
            className="col-start-1 row-start-1 inline-flex gap-1.25 justify-self-start rounded-[4px_20px_20px_20px] bg-chat px-4 py-3.5"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ delay: 1.4, duration: 0.2 }}
          >
            {[0, 1, 2].map((i) => (
              <m.i
                key={i}
                className="size-1.75 rounded-full bg-chat-ink"
                animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
              />
            ))}
          </m.span>
          <In d={1.45} className="col-start-1 row-start-1 rounded-[4px_20px_20px_20px] bg-chat px-4 py-3.5 shadow-pop">
            <b className="block text-sm font-normal text-chat-ink">Raúl, manager</b>
            <span className="mt-1 block text-base leading-[1.35] text-ui-ink">
              New dish Friday. Kitchen, watch the video. Servers, take the menu quiz, por favor.
            </span>
            <small className="mt-1.5 flex justify-end gap-1.5 text-xs text-ink-muted">
              4:30 PM
              <m.span className="text-blue" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4 }}>
                Seen ✓✓
              </m.span>
            </small>
          </In>
        </span>
      </div>
    </Card>
  );
}

function Quiz() {
  return (
    <Card when="Fri 4:55 PM · Floor team is ready">
      <Title tag={<Pop d={2.2}><Badge tone="lime" className={tag}>Passed</Badge></Pop>}>Menu quiz · Servers</Title>
      <p className="text-base text-ink-soft">New dish and allergens, before service</p>
      <div className="mt-3 h-2 overflow-hidden rounded bg-sand">
        <Fill d={0.3} t={1.8} className="w-[90%]" />
      </div>
      <div className="mt-2 flex justify-between text-sm text-ink-soft">
        <Swap d={2} from="Servers taking the quiz…" to="9 of 10 servers" />
        <m.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4 }}>
          1 reminded
        </m.span>
      </div>
    </Card>
  );
}

const moments = [Upload, Ready, Assign, Message, Quiz];

/**
 * Five moments from a week with baysics. Each card plays its whole process
 * (upload → build, tags → publish, assign → assigned, typing → seen,
 * quiz → passed) before the next one comes in.
 *
 * Decorative (the same story is told in the sections below): hidden from
 * assistive tech, only loaded on wide screens, paused while the pointer or
 * focus is in the hero or the tab is hidden, and never shown with reduced
 * motion (WCAG 2.2.2).
 */
export function HeroMoments() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [held, setHeld] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = ref.current?.closest("section");
    if (!hero) return;
    const hold = () => setHeld(true);
    const release = () => setHeld(false);
    hero.addEventListener("pointerenter", hold);
    hero.addEventListener("pointerleave", release);
    hero.addEventListener("focusin", hold);
    hero.addEventListener("focusout", release);
    return () => {
      hero.removeEventListener("pointerenter", hold);
      hero.removeEventListener("pointerleave", release);
      hero.removeEventListener("focusin", hold);
      hero.removeEventListener("focusout", release);
    };
  }, []);

  useEffect(() => {
    if (reduce || held) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setStep((s) => (s + 1) % moments.length);
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, [reduce, held]);

  if (reduce) return null;
  const Moment = moments[step];

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none relative hidden w-[312px] flex-none xl:block 2xl:w-[340px]">
      {/* Centred on the hero text block beside it, whatever the card's height. */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={step}
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.3, ease }}
          >
            <Moment />
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
