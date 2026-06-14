"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

type Cleanup = () => void;

let pluginsRegistered = false;

function registerPlugins() {
  if (!pluginsRegistered) {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    pluginsRegistered = true;
  }
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function initSplitHeadings(reduced: boolean): Cleanup {
  const headings = gsap.utils.toArray<HTMLElement>("h1, h2");
  const splits: SplitText[] = [];

  if (reduced) {
    gsap.set(headings, { opacity: 1, clearProps: "transform" });
    return () => undefined;
  }

  headings.forEach((heading) => {
    const split = new SplitText(heading, {
      type: "words,chars",
      wordsClass: "split-word",
      charsClass: "split-char"
    });

    splits.push(split);

    gsap.set(split.chars, {
      yPercent: 118,
      opacity: 0,
      rotateX: -26,
      rotateY: 8,
      filter: "blur(10px)",
      transformOrigin: "50% 100%"
    });

    gsap.to(split.chars, {
      yPercent: 0,
      opacity: 1,
      rotateX: 0,
      rotateY: 0,
      filter: "blur(0px)",
      duration: 1.05,
      ease: "expo.out",
      stagger: {
        each: 0.009,
        from: "start"
      },
      scrollTrigger: {
        trigger: heading,
        start: "top 88%",
        once: true
      }
    });
  });

  return () => {
    splits.forEach((split) => split.revert());
  };
}

function initSectionEntrances(reduced: boolean) {
  const elements = gsap.utils.toArray<HTMLElement>(".section-entrance");

  if (reduced) {
    gsap.set(elements, { opacity: 1, y: 0, filter: "blur(0px)" });
    return;
  }

  elements.forEach((element) => {
    gsap.fromTo(
      element,
      { y: 76, opacity: 0, filter: "blur(16px)", scale: 0.975, rotateX: 8 },
      {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        scale: 1,
        rotateX: 0,
        transformPerspective: 900,
        duration: 1.18,
        ease: "expo.out",
        scrollTrigger: {
          trigger: element,
          start: "top 88%",
          once: true
        }
      }
    );
  });
}

function initThemePanelMotion(reduced: boolean) {
  const panels = gsap.utils.toArray<HTMLElement>("main > .theme-panel, main > .lazy-section-shell.theme-panel");

  if (reduced) {
    gsap.set(panels, { clearProps: "clipPath,filter,transform" });
    return;
  }

  panels.forEach((panel, index) => {
    if (index === 0) {
      return;
    }

    gsap.fromTo(
      panel,
      { y: 56, scale: 0.985, opacity: 0.88 },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: panel,
          start: "top 92%",
          once: true
        }
      }
    );
  });
}

function initHeroScrollScene(reduced: boolean) {
  const hero = document.querySelector<HTMLElement>("#top");
  const canvas = document.querySelector<HTMLElement>(".hero-canvas");
  const grid = document.querySelector<HTMLElement>(".site-grid");
  const content = document.querySelector<HTMLElement>(".hero-content");
  const cue = document.querySelector<HTMLElement>(".scroll-cue");

  if (!hero) {
    return;
  }

  if (reduced) {
    gsap.set([canvas, grid, content, cue].filter(Boolean), { clearProps: "all" });
    return;
  }

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      end: "bottom top",
      scrub: 0.85
    }
  });

  if (canvas) timeline.to(canvas, { yPercent: 9, scale: 1.08, opacity: 0.42, ease: "none" }, 0);
  if (grid) timeline.to(grid, { yPercent: 11, opacity: 0.2, ease: "none" }, 0);
  if (content) timeline.to(content, { y: -86, opacity: 0.64, scale: 0.985, ease: "none" }, 0);
  if (cue) timeline.to(cue, { y: 36, opacity: 0, ease: "none" }, 0);
}

function initImageReveals(reduced: boolean) {
  const reveals = gsap.utils.toArray<HTMLElement>(".image-reveal");

  if (reduced) {
    gsap.set(reveals, { clipPath: "inset(0% 0% 0% 0%)" });
    gsap.set(".image-reveal-media", { scale: 1 });
    return;
  }

  reveals.forEach((reveal) => {
    const media = reveal.querySelector(".image-reveal-media");

    gsap.fromTo(
      reveal,
      { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
      {
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
        duration: 1.35,
        ease: "expo.out",
        scrollTrigger: {
          trigger: reveal,
          start: "top 84%",
          once: true
        }
      }
    );

    if (media) {
      gsap.fromTo(
        media,
        { scale: 1.18, yPercent: 4 },
        {
          scale: 1.04,
          yPercent: 0,
          duration: 1.6,
          ease: "expo.out",
          scrollTrigger: {
            trigger: reveal,
            start: "top 84%",
            once: true
          }
        }
      );

      if (reveal.classList.contains("work-visual-shell")) {
        gsap.to(media, {
          yPercent: -4,
          ease: "none",
          scrollTrigger: {
            trigger: reveal,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      }
    }
  });
}

function initServiceCards(reduced: boolean) {
  const cards = gsap.utils.toArray<HTMLElement>(".service-card");

  if (reduced) {
    gsap.set(cards, { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" });
    return;
  }

  gsap.fromTo(
    cards,
    { y: 86, opacity: 0, rotateX: 12, filter: "blur(12px)" },
    {
      y: 0,
      opacity: 1,
      rotateX: 0,
      filter: "blur(0px)",
      transformPerspective: 1000,
      duration: 1.05,
      ease: "expo.out",
      stagger: 0.08,
      scrollTrigger: {
        trigger: "#services",
        start: "top 68%",
        once: true
      }
    }
  );
}

function initStickyWorkSection(reduced: boolean) {
  const section = document.querySelector<HTMLElement>(".work-sticky");
  const stage = document.querySelector<HTMLElement>(".work-sticky-stage");
  const copyPanels = gsap.utils.toArray<HTMLElement>(".work-copy-panel");
  const visualPanels = gsap.utils.toArray<HTMLElement>(".work-visual-panel");
  const dotFills = gsap.utils
    .toArray<HTMLElement>(".work-step-dot")
    .map((dot) => dot.querySelector<HTMLElement>("span"))
    .filter((dot): dot is HTMLElement => Boolean(dot));
  const compact = window.matchMedia("(max-width: 767px)").matches;

  if (!section || !stage || !copyPanels.length || !visualPanels.length) {
    return;
  }

  if (reduced || compact) {
    gsap.set([...copyPanels, ...visualPanels], { clearProps: "all" });
    gsap.set(dotFills, { scaleX: 1 });
    return;
  }

  gsap.set(copyPanels, {
    autoAlpha: 0,
    y: 72,
    scale: 0.965,
    filter: "blur(14px)",
    pointerEvents: "none"
  });
  gsap.set(copyPanels[0], {
    autoAlpha: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    pointerEvents: "auto"
  });

  gsap.set(visualPanels, {
    autoAlpha: 0,
    yPercent: 12,
    scale: 1.08,
    clipPath: "inset(10% 0% 10% 0%)"
  });
  gsap.set(visualPanels[0], {
    autoAlpha: 1,
    yPercent: 0,
    scale: 1,
    clipPath: "inset(0% 0% 0% 0%)"
  });

  gsap.set(dotFills, { scaleX: 0 });
  gsap.set(dotFills[0], { scaleX: 1 });

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: () => `+=${window.innerHeight * (copyPanels.length - 1)}`,
      scrub: 0.7,
      pin: section,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true
    }
  });

  copyPanels.forEach((panel, index) => {
    if (index === 0) {
      return;
    }

    const previousCopy = copyPanels[index - 1];
    const previousVisual = visualPanels[index - 1];
    const currentVisual = visualPanels[index];

    timeline
      .to(
        previousCopy,
        {
          autoAlpha: 0,
          y: -72,
          scale: 0.97,
          filter: "blur(14px)",
          pointerEvents: "none",
          duration: 0.5,
          ease: "power2.inOut"
        },
        index - 0.42
      )
      .to(
        previousVisual,
        {
          autoAlpha: 0,
          yPercent: -10,
          scale: 0.94,
          clipPath: "inset(0% 0% 18% 0%)",
          duration: 0.58,
          ease: "power2.inOut"
        },
        index - 0.42
      )
      .fromTo(
        panel,
        { autoAlpha: 0, y: 82, scale: 0.965, filter: "blur(14px)", pointerEvents: "none" },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          pointerEvents: "auto",
          duration: 0.72,
          ease: "expo.out"
        },
        index - 0.12
      )
      .fromTo(
        currentVisual,
        { autoAlpha: 0, yPercent: 14, scale: 1.08, clipPath: "inset(14% 0% 0% 0%)" },
        {
          autoAlpha: 1,
          yPercent: 0,
          scale: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.82,
          ease: "expo.out"
        },
        index - 0.12
      );

    if (dotFills[index - 1]) {
      timeline.to(dotFills[index - 1], { scaleX: 0.22, duration: 0.3, ease: "power2.out" }, index - 0.2);
    }

    if (dotFills[index]) {
      timeline.to(dotFills[index], { scaleX: 1, duration: 0.42, ease: "power2.out" }, index - 0.16);
    }
  });

  visualPanels.forEach((panel) => {
    const media = panel.querySelector<HTMLElement>(".image-reveal-media");

    if (!media) {
      return;
    }

    gsap.fromTo(
      media,
      { scale: 1.08 },
      {
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: panel,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      }
    );
  });
}

function initTimeline(reduced: boolean) {
  const progress = document.querySelector<HTMLElement>(".timeline-progress");
  const items = gsap.utils.toArray<HTMLElement>(".timeline-item");

  if (reduced) {
    gsap.set(progress, { scaleY: 1 });
    gsap.set(items, { opacity: 1, x: 0, y: 0, rotateX: 0 });
    return;
  }

  if (progress) {
    gsap.fromTo(
      progress,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: progress.parentElement,
          start: "top 75%",
          end: "bottom 35%",
          scrub: true
        }
      }
    );
  }

  items.forEach((item) => {
    gsap.fromTo(
      item,
      { x: 58, y: 24, opacity: 0, rotateX: 9, filter: "blur(10px)" },
      {
        x: 0,
        y: 0,
        opacity: 1,
        rotateX: 0,
        filter: "blur(0px)",
        transformPerspective: 900,
        duration: 0.98,
        ease: "expo.out",
        scrollTrigger: {
          trigger: item,
          start: "top 82%",
          once: true
        }
      }
    );
  });
}

function initCounters(reduced: boolean) {
  const counters = gsap.utils.toArray<HTMLElement>("[data-counter]");

  counters.forEach((counter) => {
    const target = Number(counter.dataset.target ?? "0");
    const decimals = Number(counter.dataset.decimals ?? "0");
    const state = { value: 0 };
    const formatter = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
    const render = () => {
      counter.textContent = formatter.format(state.value);
    };

    if (reduced) {
      state.value = target;
      render();
      return;
    }

    gsap.to(state, {
      value: target,
      duration: 2.2,
      ease: "power3.out",
      onUpdate: render,
      onComplete: render,
      scrollTrigger: {
        trigger: counter,
        start: "top 86%",
        once: true
      }
    });
  });
}

function initMagneticButtons(reduced: boolean): Cleanup {
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (reduced || !finePointer) {
    return () => undefined;
  }

  const elements = gsap.utils.toArray<HTMLElement>("[data-magnetic]");
  const cleanups = elements.map((element) => {
    const strength = Number(element.dataset.magneticStrength ?? "0.28");

    const handleMove = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect();
      const x = (event.clientX - bounds.left - bounds.width / 2) * strength;
      const y = (event.clientY - bounds.top - bounds.height / 2) * strength;

      gsap.to(element, {
        x,
        y,
        duration: 0.45,
        ease: "power3.out",
        overwrite: true
      });
    };

    const handleLeave = () => {
      gsap.to(element, {
        x: 0,
        y: 0,
        duration: 0.65,
        ease: "elastic.out(1, 0.35)",
        overwrite: true
      });
    };

    element.addEventListener("pointermove", handleMove);
    element.addEventListener("pointerleave", handleLeave);

    return () => {
      element.removeEventListener("pointermove", handleMove);
      element.removeEventListener("pointerleave", handleLeave);
    };
  });

  return () => cleanups.forEach((cleanup) => cleanup());
}

export function initSiteAnimations(): Cleanup {
  registerPlugins();

  const reduced = prefersReducedMotion();
  const cleanups: Cleanup[] = [];
  const context = gsap.context(() => {
    cleanups.push(initSplitHeadings(reduced));
    initThemePanelMotion(reduced);
    initHeroScrollScene(reduced);
    initSectionEntrances(reduced);
    initImageReveals(reduced);
    initServiceCards(reduced);
    initStickyWorkSection(reduced);
    initTimeline(reduced);
    initCounters(reduced);
    cleanups.push(initMagneticButtons(reduced));
  });

  ScrollTrigger.refresh();

  return () => {
    cleanups.forEach((cleanup) => cleanup());
    context.revert();
  };
}
