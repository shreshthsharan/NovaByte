"use client";

import { useEffect } from "react";
import Lenis, { type ScrollCallback } from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let scrollRegistered = false;

function registerScrollTrigger() {
  if (!scrollRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    scrollRegistered = true;
  }
}

export function useSmoothScroll() {
  useEffect(() => {
    registerScrollTrigger();

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (time) => Math.min(1, 1.001 - Math.pow(2, -10 * time)),
      lerp: 0.1,
      wheelMultiplier: 0.74,
      touchMultiplier: 1.05,
      smoothWheel: true,
      syncTouch: false,
      anchors: {
        offset: -84,
        duration: 0.95,
        easing: (time) => 1 - Math.pow(1 - time, 4)
      },
      stopInertiaOnNavigate: true
    });

    let scrollFrame = 0;
    let latestScroll = lenis;

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    const flushScroll = () => {
      scrollFrame = 0;
      document.documentElement.style.setProperty("--scroll-progress", latestScroll.progress.toFixed(4));
      document.documentElement.style.setProperty("--scroll-velocity", Math.min(Math.abs(latestScroll.velocity) / 120, 1).toFixed(3));

      window.dispatchEvent(
        new CustomEvent("novabyte:scroll", {
          detail: {
            direction: latestScroll.direction,
            progress: latestScroll.progress,
            velocity: latestScroll.velocity
          }
        })
      );

      ScrollTrigger.update();
    };

    const handleScroll: ScrollCallback = (instance) => {
      latestScroll = instance;

      if (!scrollFrame) {
        scrollFrame = window.requestAnimationFrame(flushScroll);
      }
    };

    handleScroll(lenis);

    lenis.on("scroll", handleScroll);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      if (scrollFrame) {
        window.cancelAnimationFrame(scrollFrame);
      }

      gsap.ticker.remove(update);
      lenis.off("scroll", handleScroll);
      lenis.destroy();
    };
  }, []);
}
