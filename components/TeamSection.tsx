import Image from "next/image";

const team = [
  {
    name: "Mira Solenne",
    role: "Creative Director",
    focus: "World bible, tone, cinematic gameplay",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=85",
    height: "h-[27rem]"
  },
  {
    name: "Arin Voss",
    role: "Technical Director",
    focus: "Runtime architecture, rendering, build health",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85",
    height: "h-[23rem]"
  },
  {
    name: "Keiko Marsh",
    role: "Gameplay Lead",
    focus: "Combat readability, controller feel, prototype loops",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85",
    height: "h-[30rem]"
  },
  {
    name: "Noah Rafiq",
    role: "Backend Lead",
    focus: "Live services, telemetry, matchmaking",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85",
    height: "h-[24rem]"
  },
  {
    name: "Sana Okafor",
    role: "Art Director",
    focus: "Visual identity, materials, environment language",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=85",
    height: "h-[28rem]"
  },
  {
    name: "Julian Park",
    role: "Audio Systems Designer",
    focus: "Reactive music, mix states, diegetic UI",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85",
    height: "h-[25rem]"
  }
];

export default function TeamSection() {
  return (
    <section id="team" className="theme-panel theme-mist relative py-24 md:py-32" aria-labelledby="team-heading">
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-8 lg:px-10">
        <div className="section-entrance max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-coral">Core team</p>
          <h2 id="team-heading" className="split-heading font-display text-5xl font-semibold md:text-7xl">
            A compact crew for impossible-feeling worlds.
          </h2>
          <p className="mt-6 max-w-2xl text-text/68">
            Our leads come from engine teams, live games, film capture stages, esports tools, and creator platforms. The overlap is where NovaByte gets interesting.
          </p>
        </div>

        <div className="mt-14 columns-1 gap-5 md:columns-2 lg:columns-3">
          {team.map((member) => (
            <article
              key={member.name}
              className="image-reveal group mb-5 break-inside-avoid overflow-hidden border border-white/10 bg-white/[0.035]"
            >
              <div className={`relative ${member.height}`}>
                <Image
                  fill
                  className="image-reveal-media absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-expo group-hover:scale-105"
                  src={member.image}
                  alt=""
                  loading="lazy"
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  aria-hidden="true"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/18 to-transparent" aria-hidden="true" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal">{member.role}</p>
                  <h3 className="mt-2 font-display text-4xl font-semibold">{member.name}</h3>
                  <p className="mt-3 translate-y-3 text-sm text-text/70 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {member.focus}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
