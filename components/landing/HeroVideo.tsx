"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useMotionPaused } from "@/components/motion/pause";
import { cn } from "@/lib/cn";

/**
 * Background film. The poster is a preloaded next/image, so it is the
 * fast LCP element. The video only starts after the page has loaded, only when the
 * visitor has not asked for reduced motion and is not on data saver, and
 * it pauses while the hero is off screen.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const paused = useMotionPaused();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const slow = ["slow-2g", "2g", "3g"].includes(conn?.effectiveType ?? "");
    const update = () => setAllowed(!reduce.matches && !conn?.saveData && !slow);
    // Start the film only once the page has loaded and the browser is idle,
    // so it never competes with the poster, fonts or scripts.
    let idle = 0;
    const start = () => {
      idle = window.requestIdleCallback ? window.requestIdleCallback(update, { timeout: 2000 }) : window.setTimeout(update, 200);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    reduce.addEventListener("change", update);
    return () => {
      window.removeEventListener("load", start);
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      reduce.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video || !allowed) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    io.observe(video);
    return () => {
      io.disconnect();
      video.pause();
    };
  }, [allowed]);

  return (
    <div className="absolute inset-0 -z-10" aria-hidden="true">
      <Image
        src="/media/hero-poster.jpg"
        alt=""
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-[50%_40%]"
      />
      {allowed && !paused && (
        <video
          ref={ref}
          muted
          loop
          playsInline
          preload="metadata"
          onPlaying={() => setPlaying(true)}
          className={cn(
            "absolute inset-0 size-full object-cover object-[50%_40%] transition-opacity duration-700",
            playing ? "opacity-100" : "opacity-0",
          )}
        >
          <source src="/media/hero-640.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/media/hero.mp4" type="video/mp4" />
        </video>
      )}
    </div>
  );
}
