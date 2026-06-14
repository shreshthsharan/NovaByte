"use client";

import { useEffect, useRef } from "react";

type CursorPoint = {
  x: number;
  y: number;
};

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!finePointer || reducedMotion) {
      return undefined;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;

    if (!dot || !ring || !label) {
      return undefined;
    }

    const pointer: CursorPoint = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPosition: CursorPoint = { x: pointer.x, y: pointer.y };
    let hovering = false;
    let frame = 0;

    const moveCursor = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      dot.style.opacity = "1";
      ring.style.opacity = "1";
      dot.style.transform = `translate3d(${pointer.x - 4}px, ${pointer.y - 4}px, 0)`;
    };

    const animateRing = () => {
      ringPosition.x += (pointer.x - ringPosition.x) * 0.18;
      ringPosition.y += (pointer.y - ringPosition.y) * 0.18;
      const scale = hovering ? 1.55 : 1;
      ring.style.transform = `translate3d(${ringPosition.x - 20}px, ${ringPosition.y - 20}px, 0) scale(${scale})`;
      frame = requestAnimationFrame(animateRing);
    };

    const interactiveSelector = "a, button, input, textarea, select, [data-cursor-label], [data-magnetic]";

    const handleOver = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest(interactiveSelector) : null;

      if (!target) {
        return;
      }

      hovering = true;
      ring.classList.add("is-hovering");
      label.textContent = target.getAttribute("data-cursor-label") ?? "OPEN";
    };

    const handleOut = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest(interactiveSelector) : null;

      if (!target) {
        return;
      }

      hovering = false;
      ring.classList.remove("is-hovering");
      label.textContent = "";
    };

    document.addEventListener("pointermove", moveCursor);
    document.addEventListener("pointerover", handleOver);
    document.addEventListener("pointerout", handleOut);
    frame = requestAnimationFrame(animateRing);

    return () => {
      document.removeEventListener("pointermove", moveCursor);
      document.removeEventListener("pointerover", handleOver);
      document.removeEventListener("pointerout", handleOut);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <span ref={labelRef} className="cursor-label" />
      </div>
    </>
  );
}
