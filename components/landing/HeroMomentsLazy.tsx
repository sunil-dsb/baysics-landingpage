"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useMotionPaused } from "@/components/motion/pause";

// The moments are only shown on wide screens without reduced motion, so
// their code is split out and never downloaded on phones and tablets.
const HeroMoments = dynamic(() => import("./HeroMoments").then((m) => m.HeroMoments), { ssr: false });

export function HeroMomentsLazy() {
  const [show, setShow] = useState(false);
  const paused = useMotionPaused();

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 80rem)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setShow(wide.matches && !reduce.matches);
    update();
    wide.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      wide.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  return show && !paused ? <HeroMoments /> : null;
}
