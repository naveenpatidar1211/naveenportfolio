"use client";

import { experience } from "@/data/site";
import { Reveal, SectionHeading } from "./ui";

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHeading eyebrow="Experience" title="Where I've been building" />
        <div className="relative space-y-10 border-l border-white/10 pl-8">
          {experience.map((e, i) => (
            <Reveal key={e.title + e.period} delay={i * 0.06}>
              <div className="relative">
                <span className="absolute top-1.5 -left-[39px] h-3.5 w-3.5 rounded-full border-2 border-teal bg-ink" />
                <p className="text-xs font-semibold tracking-wider text-teal uppercase">{e.period}</p>
                <h3 className="mt-1 font-display text-lg font-semibold text-white">{e.title}</h3>
                <p className="text-sm text-slate-400">{e.org}</p>
                {e.points.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {e.points.map((pt) => (
                      <li key={pt} className="flex gap-2 text-sm text-slate-300">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
