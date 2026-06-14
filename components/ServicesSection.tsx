"use client";

import { useEffect, useRef } from "react";
import type { LucideIcon } from "lucide-react";
import { BarChart3, Clapperboard, CloudCog, Cpu, Gamepad2, Network, Workflow } from "lucide-react";

type Service = {
  title: string;
  copy: string;
  icon: LucideIcon;
  signal: string;
  color: "violet" | "teal" | "coral";
};

const services: Service[] = [
  {
    title: "Original IP Development",
    copy: "Game concepts, prototypes, vertical slices, and production plans shaped around strong player verbs and memorable worlds.",
    icon: Gamepad2,
    signal: "concept to controller",
    color: "violet"
  },
  {
    title: "Multiplayer Backend",
    copy: "Matchmaking, session services, authority models, telemetry, and launch infrastructure for real-time communities.",
    icon: CloudCog,
    signal: "low-latency live play",
    color: "teal"
  },
  {
    title: "AI Gameplay Systems",
    copy: "Directors, squad logic, procedural encounters, adaptive difficulty, and tools that make intelligent behavior tunable.",
    icon: Cpu,
    signal: "readable reactivity",
    color: "coral"
  },
  {
    title: "Connected Worlds",
    copy: "Persistent progression, economy services, social layers, creator hooks, and cross-platform player identity.",
    icon: Network,
    signal: "shared universe logic",
    color: "violet"
  },
  {
    title: "Cinematics & Capture",
    copy: "In-engine trailers, combat cameras, scripted reveals, and capture workflows built to preserve the feel of play.",
    icon: Clapperboard,
    signal: "frames with intent",
    color: "teal"
  },
  {
    title: "Tools & Pipelines",
    copy: "Editor extensions, build automation, profiling dashboards, asset validation, and team workflows that remove drag.",
    icon: Workflow,
    signal: "faster iteration loops",
    color: "coral"
  },
  {
    title: "Live Ops Strategy",
    copy: "Season planning, telemetry reviews, content cadence, player segmentation, and community rituals after launch.",
    icon: BarChart3,
    signal: "launch is day zero",
    color: "violet"
  }
];

const colorMap = {
  violet: {
    icon: "border-violet/35 bg-violet/12 text-violet group-hover:border-violet/70 group-hover:bg-violet/20 group-hover:text-violet",
    signal: "text-violet",
    border: "hover:border-violet/45",
    glow: "group-hover:shadow-[0_0_40px_rgba(122,108,255,0.18)]",
    bar: "bg-violet"
  },
  teal: {
    icon: "border-teal/35 bg-teal/12 text-teal group-hover:border-teal/70 group-hover:bg-teal/20 group-hover:text-teal",
    signal: "text-teal",
    border: "hover:border-teal/45",
    glow: "group-hover:shadow-[0_0_40px_rgba(0,230,195,0.16)]",
    bar: "bg-teal"
  },
  coral: {
    icon: "border-coral/35 bg-coral/12 text-coral group-hover:border-coral/70 group-hover:bg-coral/20 group-hover:text-coral",
    signal: "text-coral",
    border: "hover:border-coral/45",
    glow: "group-hover:shadow-[0_0_40px_rgba(255,95,125,0.15)]",
    bar: "bg-coral"
  }
};

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll<HTMLElement>(".service-card");
    if (!cards) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const card = entry.target as HTMLElement;
            const idx = parseInt(card.dataset.idx || "0", 10);
            setTimeout(() => {
              card.style.opacity = "1";
              card.style.transform = "translateY(0) scale(1)";
              card.style.filter = "blur(0px)";
            }, idx * 80);
            observer.unobserve(card);
          }
        });
      },
      { threshold: 0.12 }
    );

    cards.forEach((card, i) => {
      card.dataset.idx = String(i);
      card.style.opacity = "0";
      card.style.transform = "translateY(48px) scale(0.97)";
      card.style.filter = "blur(8px)";
      card.style.transition = "opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1), filter 0.6s ease";
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="theme-panel theme-graphite relative py-24 md:py-32"
      aria-labelledby="services-heading"
    >
      {/* Ambient glow blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-violet/10 blur-[120px] animate-[blob_8s_ease-in-out_infinite]" />
        <div className="absolute right-0 top-1/2 h-80 w-80 rounded-full bg-teal/8 blur-[100px] animate-[blob_10s_ease-in-out_2s_infinite]" />
        <div className="absolute bottom-24 left-1/3 h-72 w-72 rounded-full bg-coral/8 blur-[100px] animate-[blob_12s_ease-in-out_4s_infinite]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1440px] px-5 md:px-8 lg:px-10">

        {/* Header */}
        <div className="section-entrance mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-teal">What we build</p>
            <h2 id="services-heading" className="split-heading max-w-3xl font-display text-5xl font-semibold md:text-7xl">
              Production muscle for ambitious playable tech.
            </h2>
          </div>
          <p className="max-w-md text-text/68 md:text-lg">
            Every service is designed to leave your team with better tools, clearer systems, and fewer surprises when players arrive.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            const c = colorMap[service.color];

            return (
              <article
                key={service.title}
                className={`service-card group relative border border-white/10 bg-white/[0.035] p-6 transition-all duration-500 will-change-transform
                  ${c.border} hover:bg-white/[0.065] ${c.glow} hover:-translate-y-2
                  ${index === 6 ? "lg:col-span-3" : ""}
                `}
              >
                {/* Top bar animation on hover */}
                <div className={`absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${c.bar}`} />

                <div className="flex items-start justify-between gap-4">
                  <span className={`grid h-12 w-12 place-items-center border transition-all duration-500 ${c.icon}`}>
                    <Icon size={22} className="transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" />
                  </span>
                  <span className="font-display text-4xl font-semibold text-white/10 transition-colors duration-300 group-hover:text-white/20">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-8 font-display text-3xl font-semibold transition-colors duration-300 group-hover:text-white">
                  {service.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-text/65 transition-colors duration-300 group-hover:text-text/85">
                  {service.copy}
                </p>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4">
                  <p className={`text-xs font-bold uppercase tracking-[0.18em] transition-colors duration-300 ${c.signal}`}>
                    {service.signal}
                  </p>
                  <span className={`h-px w-8 transition-all duration-500 group-hover:w-14 ${c.bar}`} />
                </div>

                {/* Corner glow */}
                <div className="pointer-events-none absolute bottom-0 right-0 h-24 w-24 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(circle at bottom right, ${service.color === "violet" ? "rgba(122,108,255,0.15)" : service.color === "teal" ? "rgba(0,230,195,0.12)" : "rgba(255,95,125,0.12)"}, transparent 70%)`
                  }}
                />
              </article>
            );
          })}
        </div>

        {/* Bottom CTA strip */}
        <div className="section-entrance mt-14 flex flex-col items-center justify-between gap-6 border border-white/10 bg-white/[0.025] p-8 md:flex-row md:p-10">
          <div>
            <p className="font-display text-2xl font-semibold md:text-3xl">Ready to ship something extraordinary?</p>
            <p className="mt-2 text-text/60">We work best with teams who move fast and think in systems.</p>
          </div>
          <a
            href="#contact"
            data-magnetic
            className="group flex items-center gap-3 border border-teal/50 bg-teal/10 px-8 py-4 font-bold uppercase tracking-[0.14em] text-teal transition-all duration-300 hover:border-teal hover:bg-teal/20 hover:shadow-[0_0_32px_rgba(0,230,195,0.25)]"
          >
            Start a project
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
