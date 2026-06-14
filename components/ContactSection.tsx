"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ArrowUpRight, Mail, MessageSquare, Radio, Send } from "lucide-react";
import * as THREE from "three";

type ContactForm = {
  name: string;
  email: string;
  project: string;
  budget: string;
};

function useReducedMotionPreference() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}

function GalaxyPoints() {
  const pointsRef = useRef<THREE.Points>(null);
  const reduced = useReducedMotionPreference();

  const geometry = useMemo(() => {
    const positions: number[] = [];
    const colors: number[] = [];
    const color = new THREE.Color();

    for (let i = 0; i < 1200; i += 1) {
      const radius = Math.random() * 7.5;
      const branch = (i % 5) / 5;
      const angle = branch * Math.PI * 2 + radius * 0.54 + (Math.random() - 0.5) * 0.42;
      const randomX = (Math.random() - 0.5) * 0.55 * radius;
      const randomY = (Math.random() - 0.5) * 0.18;
      const randomZ = (Math.random() - 0.5) * 0.55 * radius;

      positions.push(Math.cos(angle) * radius + randomX, randomY, Math.sin(angle) * radius + randomZ);

      color.set(i % 3 === 0 ? "#6C63FF" : i % 3 === 1 ? "#00FFCC" : "#FF4D6D");
      colors.push(color.r, color.g, color.b);
    }

    const bufferGeometry = new THREE.BufferGeometry();
    bufferGeometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    bufferGeometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

    return bufferGeometry;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state) => {
    if (!pointsRef.current || reduced) {
      return;
    }

    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.12;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.34) * 0.08;
    pointsRef.current.rotation.z = -0.2 + Math.sin(state.clock.elapsedTime * 0.18) * 0.035;
  });

  return (
    <points ref={pointsRef} geometry={geometry} rotation={[0.28, 0, -0.2]}>
      <pointsMaterial size={0.034} vertexColors transparent opacity={0.9} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function ContactGalaxy() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="absolute inset-0 bg-radial-violet opacity-40" aria-hidden="true" />;
  }

  return (
    <Canvas camera={{ position: [0, 2.2, 7.4], fov: 52 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.4} />
      <GalaxyPoints />
    </Canvas>
  );
}

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState<ContactForm>({
    name: "",
    email: "",
    project: "",
    budget: "prototype"
  });
  const [status, setStatus] = useState<"idle" | "error" | "sent">("idle");
  const [galaxyReady, setGalaxyReady] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return undefined;
    }

    if (!("IntersectionObserver" in window)) {
      setGalaxyReady(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setGalaxyReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "760px 0px" }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const updateField = (field: keyof ContactForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setStatus("idle");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);

    if (!form.name.trim() || !validEmail || !form.project.trim()) {
      setStatus("error");
      return;
    }

    setStatus("sent");
    setForm({
      name: "",
      email: "",
      project: "",
      budget: form.budget
    });
  };

  return (
    <section ref={sectionRef} id="contact" className="theme-panel theme-graphite relative overflow-hidden py-24 md:py-32" aria-labelledby="contact-heading">
      <div className="contact-galaxy absolute inset-0 opacity-70" aria-hidden="true">
        {galaxyReady ? <ContactGalaxy /> : <div className="absolute inset-0 bg-radial-violet opacity-40" />}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-bg/90 via-bg/40 to-bg/92" aria-hidden="true" />

      <div className="relative mx-auto grid w-full max-w-[1440px] gap-12 px-5 md:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:px-10">
        <div className="section-entrance">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-coral">Contact</p>
          <h2 id="contact-heading" className="split-heading max-w-3xl font-display text-5xl font-semibold md:text-7xl">
            Bring us the impossible part of your build.
          </h2>
          <p className="mt-6 max-w-xl text-text/70">
            Pitch an original game, a live platform, a trailer pipeline, or a system that needs a sharper prototype. We reply with the next useful step, not a generic deck.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { icon: Mail, label: "studio@novabyte.games", title: "Direct" },
              { icon: Radio, label: "Remote-first worldwide", title: "Signal" },
              { icon: MessageSquare, label: "48-hour response window", title: "Cadence" }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="border border-white/10 bg-white/[0.04] p-4 backdrop-blur">
                  <Icon size={20} className="text-teal" />
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-text/42">{item.title}</p>
                  <p className="mt-1 text-sm text-text/72">{item.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        <form className="section-entrance border border-white/10 bg-bg/66 p-5 backdrop-blur-xl md:p-8" onSubmit={handleSubmit}>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-text/50">Name</span>
              <input
                className="mt-2 w-full border border-white/10 bg-white/[0.04] px-4 py-4 outline-none transition-colors duration-300 placeholder:text-text/28 focus:border-teal"
                value={form.name}
                onChange={(event) => updateField("name", event.target.value)}
                placeholder="Your name"
                autoComplete="name"
              />
            </label>
            <label className="block">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-text/50">Email</span>
              <input
                className="mt-2 w-full border border-white/10 bg-white/[0.04] px-4 py-4 outline-none transition-colors duration-300 placeholder:text-text/28 focus:border-teal"
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                placeholder="you@studio.com"
                autoComplete="email"
                inputMode="email"
              />
            </label>
          </div>

          <label className="mt-5 block">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-text/50">Project track</span>
            <select
              className="mt-2 w-full border border-white/10 bg-bg px-4 py-4 outline-none transition-colors duration-300 focus:border-teal"
              value={form.budget}
              onChange={(event) => updateField("budget", event.target.value)}
            >
              <option value="prototype">Prototype sprint</option>
              <option value="vertical-slice">Vertical slice</option>
              <option value="live-ops">Live ops system</option>
              <option value="technology">Technology partnership</option>
            </select>
          </label>

          <label className="mt-5 block">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-text/50">Brief</span>
            <textarea
              className="mt-2 min-h-40 w-full resize-none border border-white/10 bg-white/[0.04] px-4 py-4 outline-none transition-colors duration-300 placeholder:text-text/28 focus:border-teal"
              value={form.project}
              onChange={(event) => updateField("project", event.target.value)}
              placeholder="Tell us what you are building, what is hard, and what players should feel."
            />
          </label>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className={`text-sm ${status === "error" ? "text-coral" : status === "sent" ? "text-teal" : "text-text/52"}`}>
              {status === "error"
                ? "Add your name, a valid email, and a short brief."
                : status === "sent"
                  ? "Signal received. We will respond with a concrete next step."
                  : "Encrypted inbox simulation ready for your pitch."}
            </p>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-3 bg-teal px-6 py-4 text-sm font-bold text-bg transition-colors duration-300 hover:bg-teal/85"
              data-magnetic
              data-cursor-label="SEND"
            >
              Send signal
              {status === "sent" ? <ArrowUpRight size={17} /> : <Send size={17} />}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
