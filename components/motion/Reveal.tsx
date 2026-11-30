"use client";

import { m, useAnimationControls, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Delay in seconds, for small staggers inside a group. */
  delay?: number;
  /** "rise" slides up; "scale" grows in, for large preview panels. */
  variant?: "rise" | "scale";
  as?: "div" | "li";
};

const visible = { opacity: 1, y: 0, scale: 1 };

/**
 * Fades content in once as it scrolls into view.
 *
 * Progressive enhancement: the server HTML is fully visible (fast first
 * paint, readable without JavaScript, nothing hidden from crawlers). After
 * hydration, only elements that start below the fold are set to their
 * hidden state, so nothing on screen ever flickers.
 */
export function Reveal({ children, className, delay = 0, variant = "rise", as = "div" }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const controls = useAnimationControls();
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [armed, setArmed] = useState(false);
  const Comp = as === "li" ? m.li : m.div;

  useEffect(() => {
    const el = ref.current;
    if (reduce || !el || el.getBoundingClientRect().top < window.innerHeight) return;
    controls.set(variant === "scale" ? { scale: 0.97 } : { opacity: 0, y: 20 });
    setArmed(true);
  }, [controls, reduce, variant]);

  useEffect(() => {
    if (armed && inView) controls.start({ ...visible, transition: { duration: 0.45, delay, ease: [0.2, 0.8, 0.2, 1] } });
  }, [armed, inView, controls, delay]);

  return (
    <Comp ref={ref as Ref<HTMLDivElement & HTMLLIElement>} className={className} initial={false} animate={controls}>
      {children}
    </Comp>
  );
}
