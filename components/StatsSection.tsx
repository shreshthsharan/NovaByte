const marqueeItems = [
  "adaptive AI encounters",
  "cinematic toolchains",
  "deterministic multiplayer",
  "reactive music states",
  "procedural mission design",
  "creator-ready telemetry",
  "cross-platform live ops",
  "real-time worldbuilding"
];

const communityStats = [
  {
    value: 4.8,
    decimals: 1,
    suffix: "M",
    label: "closed-test combat events captured"
  },
  {
    value: 98,
    decimals: 0,
    suffix: "",
    label: "countries represented in playtests"
  },
  {
    value: 37,
    decimals: 0,
    suffix: "%",
    label: "faster iteration after tool automation"
  },
  {
    value: 12.4,
    decimals: 1,
    suffix: "B",
    label: "simulation frames profiled"
  }
];

export function StatsMarquee() {
  const repeatedItems = [...marqueeItems, ...marqueeItems];

  return (
    <section className="theme-panel theme-mist relative border-y border-white/10 py-5" aria-label="NovaByte capabilities ticker">
      <div className="marquee-mask overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
          {repeatedItems.map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-8 text-sm font-bold uppercase tracking-[0.22em] text-text/62">
              {item}
              <span className="h-2 w-2 bg-teal shadow-teal" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function StatsSection() {
  return (
    <section id="stats" className="theme-panel theme-ink relative overflow-hidden py-24 md:py-32" aria-labelledby="stats-heading">
      <div className="absolute inset-0 bg-radial-teal opacity-40" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-[1440px] px-5 md:px-8 lg:px-10">
        <div className="section-entrance max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-teal">Community signal</p>
          <h2 id="stats-heading" className="split-heading font-display text-5xl font-semibold md:text-7xl">
            We tune by watching real players solve real problems.
          </h2>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
          {communityStats.map((stat) => (
            <article key={stat.label} className="bg-bg p-6 md:p-8">
              <div className="flex items-end gap-1 font-display text-5xl font-semibold text-teal md:text-6xl">
                <span data-counter data-target={stat.value} data-decimals={stat.decimals}>
                  0
                </span>
                <span>{stat.suffix}</span>
              </div>
              <p className="mt-5 max-w-56 text-sm font-medium uppercase tracking-[0.16em] text-text/55">{stat.label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
