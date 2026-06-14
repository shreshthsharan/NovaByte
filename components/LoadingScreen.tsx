"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

type LoadingScreenProps = {
  onComplete: () => void;
};

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const pathRefs = useRef<SVGPathElement[]>([]);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const paths = pathRefs.current.filter(Boolean);

    paths.forEach((path) => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
      path.style.transition = "stroke-dashoffset 1.1s cubic-bezier(0.65, 0, 0.35, 1)";
    });

    const frame = requestAnimationFrame(() => {
      paths.forEach((path, index) => {
        window.setTimeout(() => {
          path.style.strokeDashoffset = "0";
        }, index * 140);
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [prefersReducedMotion]);

  useEffect(() => {
    const duration = prefersReducedMotion ? 600 : 2800;
    const start = performance.now();
    let frame = 0;

    const tick = (time: number) => {
      const elapsed = time - start;
      const nextProgress = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(nextProgress);

      if (elapsed >= duration) {
        onComplete();
        return;
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [onComplete, prefersReducedMotion]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] grid place-items-center overflow-hidden bg-bg"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      aria-label="NovaByte Studios loading"
    >
      <div className="absolute inset-0 site-grid opacity-80" />
      <motion.div
        className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet/25"
        animate={prefersReducedMotion ? undefined : { rotate: 360, scale: [1, 1.08, 1] }}
        transition={{ duration: 2.8, ease: "linear", repeat: Infinity }}
      />
      <motion.div
        className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 border border-teal/30"
        animate={prefersReducedMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 2.2, ease: "linear", repeat: Infinity }}
      />
      <div className="relative mx-auto flex w-[min(88vw,34rem)] flex-col items-center gap-7 px-6 text-center">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-teal shadow-teal" />
          <span className="font-display text-sm font-semibold uppercase tracking-[0.24em] text-text/70">
            Booting Klikrz Studios
          </span>
        </div>
        <div>
          <svg
            width="140"
            height="84"
            viewBox="0 0 140 84"
            fill="none"
            className="mx-auto text-text"
            aria-hidden="true"
          >
            {/* N */}
            <path
              ref={(el) => {
                if (el) pathRefs.current[0] = el;
              }}
              d="M8 76V8L52 76V8"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={prefersReducedMotion ? undefined : { strokeDasharray: 1, strokeDashoffset: 1 }}
            />
            {/* B */}
            <path
              ref={(el) => {
                if (el) pathRefs.current[1] = el;
              }}
              d="M76 8H108C116 8 122 14 122 22C122 30 116 36 108 36H76V8Z M76 36H112C120 36 126 43 126 51C126 59 120 76 112 76H76V36Z"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={prefersReducedMotion ? undefined : { strokeDasharray: 1, strokeDashoffset: 1 }}
            />
          </svg>
          <p className="mt-3 text-sm font-medium uppercase tracking-[0.22em] text-text/55">
            Streaming worlds into memory
          </p>
        </div>
        <div className="w-full">
          <div className="mb-3 flex items-center justify-between text-xs font-medium uppercase tracking-[0.18em] text-text/55">
            <span>Startup sequence</span>
            <span>{progress}%</span>
          </div>
          <div className="h-px w-full overflow-hidden bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-violet via-teal to-coral"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
