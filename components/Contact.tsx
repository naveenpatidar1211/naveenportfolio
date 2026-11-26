"use client";

import { CalendarDays, Mail } from "lucide-react";
import { site } from "@/data/site";
import { LinkedInIcon, Reveal } from "./ui";

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-teal/15 via-ink-2 to-violet/20 p-8 text-center sm:p-14">
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
            <div className="relative">
              <p className="text-sm font-semibold tracking-[0.2em] text-teal uppercase">Let&apos;s talk</p>
              <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-bold text-white sm:text-5xl">
                Have a process that AI could take off your team&apos;s hands?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-slate-300">
                Tell me about it on a free 30-minute call. You&apos;ll leave with a clear idea of what&apos;s possible, how long it takes and what it costs.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={site.calendly}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-ink transition hover:bg-teal"
                >
                  <CalendarDays className="h-4 w-4" /> Book a call
                </a>
                <a href={`mailto:${site.email}`} className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-white hover:bg-white/10">
                  <Mail className="h-4 w-4" /> {site.email}
                </a>
              </div>

              <div className="mt-6 flex items-center justify-center gap-4 text-sm text-slate-300">
                <a href={site.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white">
                  <LinkedInIcon className="h-4 w-4" /> LinkedIn
                </a>
                {site.fiverr && (
                  <a href={site.fiverr} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white">
                    <span className="font-bold">fi</span> Fiverr
                  </a>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
