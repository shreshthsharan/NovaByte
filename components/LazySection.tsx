"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type LazySectionProps = {
  anchorId: string;
  children: ReactNode;
  className?: string;
  minHeight?: string;
  rootMargin?: string;
};

export default function LazySection({
  anchorId,
  children,
  className = "",
  minHeight = "80vh",
  rootMargin = "900px 0px"
}: LazySectionProps) {
  const shellRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const shell = shellRef.current;

    if (!shell) {
      return undefined;
    }

    if (!("IntersectionObserver" in window)) {
      setActive(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(shell);

    return () => observer.disconnect();
  }, [rootMargin]);

  useEffect(() => {
    if (!active) {
      return undefined;
    }

    const frame = window.requestAnimationFrame(() => {
      window.dispatchEvent(new CustomEvent("novabyte:lazy-section-ready", { detail: { anchorId } }));
    });

    const timer = window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent("novabyte:lazy-section-ready", { detail: { anchorId } }));
    }, 420);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [active, anchorId]);

  return (
    <div
      ref={shellRef}
      id={active ? undefined : anchorId}
      className={`lazy-section-shell ${active ? "is-loaded" : ""} ${className}`}
      style={{ minHeight: active ? undefined : minHeight }}
    >
      {active ? children : <div className="lazy-section-placeholder" aria-hidden="true" />}
    </div>
  );
}
