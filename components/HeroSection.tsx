"use client";

import dynamic from "next/dynamic";
import { ArrowUpRight, Play, ShieldCheck } from "lucide-react";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-radial-violet opacity-60" aria-hidden="true" />
});

const heroMetrics = [
  { value: "4", label: "Original universes in production" },
  { value: "120hz", label: "Real-time gameplay targets" },
  { value: "24/7", label: "Live ops observability" }
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-20" aria-labelledby="hero-heading">
      <div className="hero-canvas absolute inset-0" aria-hidden="true">
        <HeroCanvas />
      </div>
      <div className="site-grid absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-bg via-bg/80 to-transparent" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-[1440px] items-center px-5 py-16 md:px-8 lg:px-10">
        <div className="max-w-5xl">
          <div className="section-entrance mb-8 inline-flex items-center gap-3 border border-white/10 bg-white/[0.035] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-text/70 backdrop-blur-md">
            <span className="h-2 w-2 bg-teal shadow-teal" />
            cinematic games + adaptive technology
          </div>
          <h1 id="hero-heading" className="split-heading max-w-5xl font-display text-6xl font-semibold sm:text-7xl md:text-8xl lg:text-9xl">
            Worlds that feel engineered from starlight.
          </h1>
          <p className="section-entrance mt-8 max-w-2xl text-lg text-text/72 md:text-xl">
            Klikrz Studios builds playable universes, multiplayer infrastructure, and real-time creative systems for players who expect every frame to matter.
          </p>

          <div className="section-entrance mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#games"
              className="inline-flex items-center justify-center gap-3 bg-violet px-6 py-4 text-sm font-bold text-white shadow-glow transition-transform duration-300 hover:bg-violet/90"
              data-magnetic
              data-cursor-label="PLAY"
            >
              Explore the slate
              <Play size={17} fill="currentColor" strokeWidth={2.2} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-3 border border-white/14 bg-white/[0.035] px-6 py-4 text-sm font-bold backdrop-blur-md transition-colors duration-300 hover:border-teal/70 hover:text-teal"
              data-magnetic
              data-cursor-label="BUILD"
            >
              Build with us
              <ArrowUpRight size={17} strokeWidth={2.2} />
            </a>
          </div>

          <div className="section-entrance mt-12 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
            {heroMetrics.map((metric) => (
              <div key={metric.label} className="border border-white/10 bg-white/[0.035] p-4 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-teal" />
                  <span className="font-display text-2xl font-semibold">{metric.value}</span>
                </div>
                <p className="mt-2 text-xs uppercase tracking-[0.16em] text-text/52">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
