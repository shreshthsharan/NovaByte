"use client";

import { useEffect, useRef } from "react";

const milestones = [
  {
    year: "2022",
    title: "Prototype-first studio",
    copy: "NovaByte began as a tight technical art and gameplay team building rapid prototypes for streamers, indie publishers, and experimental VR labs."
  },
  {
    year: "2023",
    title: "Engine discipline",
    copy: "We formalized our real-time pipeline around deterministic simulation, cinematic tooling, and multiplayer observability from day one."
  },
  {
    year: "2024",
    title: "Original IP slate",
    copy: "The studio greenlit a focused slate of worlds that share backend services while keeping distinct art direction and player fantasy."
  },
  {
    year: "2025",
    title: "Community operations",
    copy: "Closed tests became live rituals: telemetry review, creator feedback rooms, weekly balance labs, and transparent roadmap broadcasts."
  },
  {
    year: "2026",
    title: "Playable futures",
    copy: "NovaByte now partners with teams that need cinematic craft, scalable technology, and launch systems built for real communities."
  }
];

const clients = [
  { name: "AstraForge", role: "Co-op extraction" },
  { name: "Orbit Labs", role: "Racing systems" },
  { name: "GlyphWorks", role: "Puzzle adventure" },
  { name: "Neon Harbor", role: "Live ops platform" },
  { name: "Echo Unit", role: "AI squad systems" },
  { name: "PulseVault", role: "Narrative RPG" },
  { name: "IronMesh", role: "MMO infrastructure" },
  { name: "VoidFrame", role: "Cinematic trailer" },
];

const testimonials = [
  {
    quote: "NovaByte ships with a level of craft and ambition we rarely see. They build like a studio twice their size.",
    author: "Jordan Vale",
    role: "Lead Producer, AstraForge",
    accent: "border-teal/40",
    tag: "teal"
  },
  {
    quote: "Their AI director work on Tactical Director changed how we think about enemy behavior across our entire pipeline.",
    author: "Sam Ochoa",
    role: "CTO, Echo Unit",
    accent: "border-violet/40",
    tag: "violet"
  },
  {
    quote: "We needed a studio that could prototype fast and think long-term. NovaByte delivered both without compromise.",
    author: "Priya Nair",
    role: "Creative Director, GlyphWorks",
    accent: "border-coral/40",
    tag: "coral"
  }
];

export default function StudioStory() {
  return (
    <section id="studio" className="theme-panel theme-mist relative py-24 md:py-32" aria-labelledby="studio-heading">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" aria-hidden="true" />

      {/* ── STUDIO STORY ── */}
      <div className="mx-auto grid w-full max-w-[1440px] gap-14 px-5 md:px-8 lg:grid-cols-[0.86fr_1.14fr] lg:px-10">
        <div className="section-entrance lg:sticky lg:top-28 lg:h-max">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-coral">Studio story</p>
          <h2 id="studio-heading" className="split-heading font-display text-5xl font-semibold md:text-7xl">
            Built like a lab, paced like a launch team.
          </h2>
          <p className="mt-6 max-w-md text-text/70">
            We believe the best games come from small teams with sharp tools, reliable feedback loops, and enough technical courage to make ambitious moments feel effortless.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-4 top-0 h-full w-px bg-white/10 md:left-8" aria-hidden="true">
            <span className="timeline-progress block h-full w-px bg-gradient-to-b from-violet via-teal to-coral" />
          </div>
          <div className="space-y-8 md:space-y-12">
            {milestones.map((milestone) => (
              <article key={milestone.year} className="timeline-item relative pl-12 md:pl-20">
                <span className="absolute left-[0.56rem] top-2 h-4 w-4 border border-teal bg-bg shadow-teal md:left-[1.56rem]" aria-hidden="true" />
                <div className="border border-white/10 bg-white/[0.035] p-6 backdrop-blur md:p-8">
                  <span className="font-display text-4xl font-semibold text-teal">{milestone.year}</span>
                  <h3 className="mt-4 font-display text-3xl font-semibold md:text-4xl">{milestone.title}</h3>
                  <p className="mt-4 text-text/70">{milestone.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* ── CLIENTS LOGO MARQUEE ── */}
      <div className="mt-24 border-t border-white/10 pt-20">
        <div className="mx-auto w-full max-w-[1440px] px-5 md:px-8 lg:px-10">
          <p className="section-entrance mb-10 text-center text-sm font-semibold uppercase tracking-[0.22em] text-text/40">
            Teams we&apos;ve shipped with
          </p>
          <div className="clients-marquee-mask overflow-hidden">
            <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
              {[...clients, ...clients].map((c, i) => (
                <div
                  key={`${c.name}-${i}`}
                  className="flex flex-col items-center gap-2 border border-white/10 bg-white/[0.03] px-8 py-5 backdrop-blur transition-colors duration-300 hover:border-teal/30 hover:bg-white/[0.06]"
                >
                  <span className="font-display text-xl font-semibold tracking-tight text-text/80">{c.name}</span>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-text/38">{c.role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── TESTIMONIALS ── */}
      <div className="mt-20">
        <div className="mx-auto w-full max-w-[1440px] px-5 md:px-8 lg:px-10">
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <article
                key={t.author}
                className={`section-entrance border ${t.accent} bg-white/[0.03] p-7 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:bg-white/[0.06]`}
                style={{ animationDelay: `${i * 0.12}s` }}
              >
                <div className="mb-5 font-display text-5xl leading-none text-teal opacity-60" aria-hidden="true">&ldquo;</div>
                <blockquote className="text-base leading-relaxed text-text/80">{t.quote}</blockquote>
                <footer className="mt-6 border-t border-white/10 pt-5">
                  <p className="font-display text-lg font-semibold">{t.author}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-text/44">{t.role}</p>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
