"use client";

import { setMotionPaused, useMotionPaused } from "@/components/motion/pause";

/** Pause / play for the hero video, the hero story card and the ticker. */
export function MotionToggle() {
  const paused = useMotionPaused();
  return (
    <button
      type="button"
      aria-pressed={paused}
      onClick={() => setMotionPaused(!paused)}
      className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full border border-white/55 bg-black/45 text-white transition-colors hover:bg-black/65 md:top-auto md:right-6 md:bottom-6 motion-reduce:hidden"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={paused ? "M8 5v14l11-7z" : "M7 5h4v14H7zM13 5h4v14h-4z"} />
      </svg>
      <span className="sr-only">{paused ? "Play video and animations" : "Pause video and animations"}</span>
    </button>
  );
}
