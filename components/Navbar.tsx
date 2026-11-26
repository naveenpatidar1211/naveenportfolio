"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";

const links = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || open ? "border-b border-white/10 bg-ink/80 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="font-display text-lg font-bold text-white">
          Naveen<span className="text-teal">.</span>ai
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm text-slate-300 transition hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={site.calendly}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-full bg-teal px-4 py-2 text-sm font-semibold text-ink transition hover:bg-teal/90 md:inline-block"
        >
          Book a call
        </a>

        <button className="text-white md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <ul className="space-y-1 px-5 pb-5 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-slate-200 hover:bg-white/5">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={site.calendly} target="_blank" rel="noreferrer" className="mt-2 block rounded-full bg-teal px-4 py-2 text-center font-semibold text-ink">
              Book a call
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
