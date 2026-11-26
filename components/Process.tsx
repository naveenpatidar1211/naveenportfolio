"use client";

import { process } from "@/data/site";
import { Reveal, SectionHeading } from "./ui";

export default function Process() {
  return (
    <section id="process" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="How we work together"
          title="From idea to production, end to end"
          text="One point of contact from the first call to the handover, with demos along the way so you always know where things stand."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((s, i) => (
            <Reveal key={s.step} delay={i * 0.08}>
              <div className="glass relative h-full rounded-2xl p-6">
                <span className="font-display text-4xl font-bold text-gradient">{s.step}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
