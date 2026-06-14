"use client";

import { useEffect, useMemo, useState } from "react";

type SectionLink = {
  id: string;
  label: string;
  marker: string;
};

type ScrollState = {
  activeId: string;
  progress: number;
};

const sectionLinks: SectionLink[] = [
  { id: "top", label: "Top", marker: "NB" },
  { id: "games", label: "Games", marker: "01" },
  { id: "studio", label: "Studio", marker: "02" },
  { id: "services", label: "Services", marker: "03" },
  { id: "team", label: "Team", marker: "04" },
  { id: "stats", label: "Signal", marker: "05" },
  { id: "contact", label: "Contact", marker: "06" }
];

function getScrollState(sections: SectionLink[]): ScrollState {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.min(1, Math.max(0, scrollTop / maxScroll));
  const anchor = scrollTop + window.innerHeight * 0.38;
  let activeId = sections[0]?.id ?? "top";

  sections.forEach((section) => {
    const element = document.getElementById(section.id);

    if (element && element.offsetTop - 120 <= anchor) {
      activeId = section.id;
    }
  });

  if (progress > 0.985) {
    activeId = sections[sections.length - 1]?.id ?? activeId;
  }

  return { activeId, progress };
}

export default function ScrollProgress() {
  const sections = useMemo(() => sectionLinks, []);
  const [state, setState] = useState<ScrollState>({ activeId: "top", progress: 0 });

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setState(getScrollState(sections));
    };

    const requestUpdate = () => {
      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("novabyte:scroll", requestUpdate);
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      window.removeEventListener("novabyte:scroll", requestUpdate);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [sections]);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[60] h-px bg-white/10 lg:hidden" aria-hidden="true">
        <span
          className="block h-full origin-left bg-gradient-to-r from-violet via-teal to-coral shadow-teal"
          style={{ transform: `scaleX(${state.progress})` }}
        />
      </div>

      <nav className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 lg:block" aria-label="Section progress">
        <div className="relative flex flex-col items-center gap-3 py-3">
          <span className="absolute bottom-3 left-1/2 top-3 w-px -translate-x-1/2 bg-white/12" aria-hidden="true" />
          <span
            className="absolute left-1/2 top-3 w-px origin-top -translate-x-1/2 bg-gradient-to-b from-violet via-teal to-coral shadow-teal"
            style={{ bottom: "0.75rem", transform: `translateX(-50%) scaleY(${state.progress})` }}
            aria-hidden="true"
          />

          {sections.map((section) => {
            const active = state.activeId === section.id;

            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={active ? "location" : undefined}
                className="group relative grid h-8 w-8 place-items-center outline-none"
                data-cursor-label={section.label}
              >
                <span
                  className={`grid h-4 w-4 place-items-center border bg-bg transition-all duration-300 ${
                    active ? "border-teal shadow-teal" : "border-white/22 group-hover:border-teal/70"
                  }`}
                  aria-hidden="true"
                >
                  <span className={`h-1.5 w-1.5 transition-colors duration-300 ${active ? "bg-teal" : "bg-white/40 group-hover:bg-teal"}`} />
                </span>
                <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap border border-white/10 bg-bg/86 px-3 py-1.5 text-[0.64rem] font-bold uppercase tracking-[0.18em] text-text/70 opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
                  {section.marker} / {section.label}
                </span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
