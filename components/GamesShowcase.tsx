"use client";

import Image from "next/image";
import { ArrowUpRight, BadgeCheck, Boxes, Cpu, RadioTower } from "lucide-react";

const works = [
  {
    client: "AstraForge",
    project: "Blackout Protocol",
    type: "Co-op extraction vertical slice",
    year: "2026",
    copy: "A cinematic four-player infiltration slice with adaptive alert states, route pressure, and readable chaos across orbital interiors.",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1600&q=85",
    accent: "from-violet/85",
    metrics: ["4 player co-op", "120hz target", "AI alarm director"],
    tags: ["Gameplay prototype", "Realtime lighting", "Combat readability"]
  },
  {
    client: "Orbit Labs",
    project: "Starfall Drift",
    type: "Zero-g racing systems",
    year: "2025",
    copy: "A velocity-first racing prototype with drafting lines, ship feel tuning, and cinematic track reveals through collapsing asteroid fields.",
    image: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?auto=format&fit=crop&w=1600&q=85",
    accent: "from-teal/80",
    metrics: ["32 ship ghosts", "Spline camera tools", "Physics assist"],
    tags: ["Vehicle feel", "Track tools", "FX direction"]
  },
  {
    client: "GlyphWorks",
    project: "Glyphbreaker",
    type: "Action puzzle adventure",
    year: "2025",
    copy: "A reactive temple sandbox where combat puzzles, room logic, and environmental hazards are rewritten by the player's choices.",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1600&q=85",
    accent: "from-coral/80",
    metrics: ["18 logic verbs", "Branching rooms", "Camera scripting"],
    tags: ["Puzzle systems", "Level scripting", "Narrative tools"]
  },
  {
    client: "Neon Harbor",
    project: "Foundry Live",
    type: "Automation + live ops platform",
    year: "2024",
    copy: "A connected factory-builder prototype with telemetry hooks, market shock simulation, and player-facing production rituals.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1600&q=85",
    accent: "from-violet/80",
    metrics: ["Live dashboards", "Economy tests", "Tool automation"],
    tags: ["Simulation", "Telemetry", "Live ops"]
  },
  {
    client: "Echo Unit",
    project: "Tactical Director",
    type: "Squad AI and mission logic",
    year: "2024",
    copy: "A compact tactical framework for procedural briefings, synchronized squads, and enemies that learn from repeated player behavior.",
    image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=1600&q=85",
    accent: "from-teal/80",
    metrics: ["AI memory", "Mission grammar", "Squad sync"],
    tags: ["AI director", "Tactics UX", "Procedural ops"]
  }
];

const tagIcons = [Cpu, Boxes, RadioTower];

export default function GamesShowcase() {
  return (
    <section id="games" className="work-sticky theme-panel theme-graphite relative py-24 md:py-32" aria-labelledby="games-heading">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/16 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute right-[-12rem] top-28 h-[28rem] w-[34rem] rotate-6 border border-teal/20 opacity-50" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-24 left-[-10rem] h-[22rem] w-[30rem] -rotate-6 border border-violet/20 opacity-50" aria-hidden="true" />

      <div className="mx-auto mb-14 grid w-full max-w-[1440px] gap-8 px-5 md:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:px-10">
        <div className="section-entrance">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-teal">Client work</p>
          <h2 id="games-heading" className="split-heading max-w-4xl font-display text-5xl font-semibold md:text-7xl lg:text-8xl">
            Sticky case studies built for motion.
          </h2>
        </div>
        <p className="section-entrance max-w-xl self-end text-text/68 md:text-lg">
          Scroll through selected projects in one pinned stage. Each frame changes the client, craft focus, visual direction, and build signal without dragging a heavy horizontal canvas across the page.
        </p>
      </div>

      <div className="work-sticky-stage mx-auto grid min-h-[calc(100vh-5rem)] w-full max-w-[1440px] items-center gap-8 px-5 md:px-8 lg:grid-cols-[0.86fr_1.14fr] lg:px-10">
        <div className="relative order-2 min-h-[30rem] lg:order-1 lg:min-h-[36rem]">
          {works.map((work, index) => (
            <article key={work.project} className="work-copy-panel absolute inset-0 flex flex-col justify-center">
              <div className="mb-7 flex flex-wrap items-center gap-3">
                <span className="border border-teal/30 bg-teal/10 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-teal">
                  {work.client}
                </span>
                <span className="border border-white/12 bg-white/[0.05] px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-text/62">
                  {work.year}
                </span>
              </div>

              <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-coral">{work.type}</p>
              <h3 className="font-display text-5xl font-semibold md:text-7xl">{work.project}</h3>
              <p className="mt-6 max-w-xl text-lg text-text/72">{work.copy}</p>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {work.metrics.map((metric) => (
                  <div key={metric} className="border border-white/10 bg-white/[0.045] p-4 backdrop-blur">
                    <BadgeCheck size={17} className="text-teal" />
                    <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-text/64">{metric}</p>
                  </div>
                ))}
              </div>

              <a
                href="#contact"
                className="mt-8 inline-flex w-max items-center gap-2 border border-white/14 bg-white/[0.07] px-5 py-3 text-sm font-bold backdrop-blur transition-colors duration-300 hover:border-teal/70 hover:text-teal"
                data-magnetic
                data-cursor-label="CASE"
              >
                Discuss similar work
                <ArrowUpRight size={16} />
              </a>
            </article>
          ))}
        </div>

        <div className="work-visual-shell image-reveal relative order-1 min-h-[28rem] overflow-hidden border border-white/10 bg-white/[0.035] shadow-[0_34px_110px_rgba(0,0,0,0.34)] lg:order-2 lg:min-h-[42rem]">
          <div className="absolute inset-0 bg-grid-noise opacity-35" aria-hidden="true" />
          {works.map((work, index) => (
            <div key={work.project} className="work-visual-panel absolute inset-0" data-work-index={index}>
              <Image
                fill
                className="image-reveal-media object-cover"
                src={work.image}
                alt=""
                sizes="(min-width: 1024px) 56vw, 100vw"
                loading={index === 0 ? "eager" : "lazy"}
                priority={index === 0}
                aria-hidden="true"
              />
              <div className={`absolute inset-0 bg-gradient-to-tr ${work.accent} via-bg/32 to-bg/8`} aria-hidden="true" />
              <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/16 to-transparent" aria-hidden="true" />
              <div className="absolute left-5 top-5 flex gap-2 md:left-7 md:top-7">
                {work.tags.map((tag, tagIndex) => {
                  const Icon = tagIcons[tagIndex] ?? Cpu;
                  return (
                    <span key={tag} className="inline-flex items-center gap-2 bg-bg/58 px-3 py-2 text-xs font-semibold text-text/76 backdrop-blur">
                      <Icon size={14} className="text-teal" />
                      {tag}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
          <div className="absolute bottom-5 left-5 right-5 z-10 flex items-center justify-between border border-white/10 bg-bg/54 p-3 backdrop-blur-md md:bottom-7 md:left-7 md:right-7">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-text/56">Selected work</span>
            <div className="flex gap-2" aria-hidden="true">
              {works.map((work, index) => (
                <span key={work.project} className="work-step-dot h-2 w-8 bg-white/22">
                  <span className="block h-full origin-left scale-x-0 bg-teal" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
