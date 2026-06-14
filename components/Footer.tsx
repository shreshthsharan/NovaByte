"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, Github, Instagram, Twitch, Youtube } from "lucide-react";

const footerLinks = [
  { label: "Games", href: "#games" },
  { label: "Studio", href: "#studio" },
  { label: "Services", href: "#services" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" }
];

const socials = [
  { label: "Twitch", href: "https://www.twitch.tv", icon: Twitch },
  { label: "YouTube", href: "https://www.youtube.com", icon: Youtube },
  { label: "Instagram", href: "https://www.instagram.com", icon: Instagram },
  { label: "GitHub", href: "https://github.com", icon: Github }
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("Monthly build notes, playtest windows, and studio dispatches.");

  const subscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    setMessage(isValid ? "You are on the NovaByte signal list." : "Enter a valid email to join the signal list.");

    if (isValid) {
      setEmail("");
    }
  };

  return (
    <footer className="theme-panel theme-mist border-t border-white/10 bg-bg px-5 py-12 text-text md:px-8 lg:px-10">
      <div className="mx-auto grid w-full max-w-[1440px] gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="section-entrance">
          <a href="#top" className="inline-flex items-center gap-3" data-cursor-label="TOP">
            <span className="grid h-11 w-11 place-items-center border border-white/12 bg-white/[0.035] font-display text-sm font-semibold">KR</span>
            <span className="font-display text-2xl font-semibold">Klikrz Studios</span>
          </a>
          <p className="mt-5 max-w-md text-text/60">
            Cinematic games, real-time tools, and multiplayer systems for the next generation of interactive entertainment.
          </p>
        </div>

        <div className="section-entrance grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-text/42">Navigation</p>
            <div className="grid grid-cols-2 gap-3">
              {footerLinks.map((link) => (
                <a key={link.href} href={link.href} className="text-sm font-medium text-text/68 transition-colors duration-300 hover:text-teal">
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-7 flex gap-3">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="grid h-10 w-10 place-items-center border border-white/10 bg-white/[0.035] text-text/68 transition-colors duration-300 hover:border-teal/60 hover:text-teal"
                    aria-label={social.label}
                    data-cursor-label={social.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-text/42">Newsletter</p>
            <form className="flex flex-col gap-3 sm:flex-row" onSubmit={subscribe}>
              <input
                className="min-h-12 flex-1 border border-white/10 bg-white/[0.04] px-4 outline-none transition-colors duration-300 placeholder:text-text/28 focus:border-teal"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@domain.com"
                inputMode="email"
                autoComplete="email"
              />
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 bg-violet px-5 text-sm font-bold text-white transition-colors duration-300 hover:bg-violet/88"
                data-magnetic
                data-cursor-label="JOIN"
              >
                Join
                <ArrowUpRight size={16} />
              </button>
            </form>
            <p className="mt-3 text-sm text-text/52">{message}</p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex w-full max-w-[1440px] flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.18em] text-text/38 md:flex-row">
        <span>© 2026 Klikrz Studios</span>
        <span>Built for players, creators, and impossible prototypes.</span>
      </div>
    </footer>
  );
}
