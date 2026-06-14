"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navItems = [
  { label: "Games", href: "#games" },
  { label: "Studio", href: "#studio" },
  { label: "Services", href: "#services" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });

    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={`site-nav fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled ? "is-scrolled border-b border-border bg-bg/82 shadow-[0_18px_70px_rgba(8,10,18,0.16)] backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 w-full max-w-[1440px] items-center justify-between px-5 md:px-8 lg:px-10">
        <a href="#top" className="group flex items-center gap-3" data-cursor-label="TOP">
          <span className="grid h-10 w-10 place-items-center border border-white/10 bg-white/[0.03] font-display text-sm font-semibold transition-colors duration-300 group-hover:border-teal/60">
            KS
          </span>
          <span className="hidden font-display text-lg font-semibold sm:block">Klikrz</span>
        </a>

        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-text/70 transition-colors duration-300 hover:bg-white/[0.06] hover:text-text"
              data-cursor-label={item.label}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-teal/35 bg-teal/10 px-5 py-3 text-sm font-semibold text-teal transition-colors duration-300 hover:border-teal hover:bg-teal/15"
            data-magnetic
            data-cursor-label="START"
          >
            Start a build
            <ArrowUpRight size={16} strokeWidth={2.2} />
          </a>
        </div>

        <button
          className="grid h-11 w-11 place-items-center border border-white/10 bg-white/[0.04] md:hidden"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <motion.div
        className="overflow-hidden border-t border-white/10 bg-bg/92 backdrop-blur-xl md:hidden"
        initial={false}
        animate={{ height: menuOpen ? "auto" : 0 }}
        transition={{ duration: 0.34, ease: [0.19, 1, 0.22, 1] }}
      >
        <div className="flex flex-col gap-1 px-5 py-5">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="border border-white/10 bg-white/[0.03] px-4 py-4 font-display text-2xl font-medium"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      </motion.div>
    </header>
  );
}
