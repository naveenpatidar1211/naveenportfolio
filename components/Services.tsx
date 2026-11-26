"use client";

import { Bot, FileText, Plug, Phone, Workflow, Server } from "lucide-react";
import { services } from "@/data/site";
import { Reveal, SectionHeading } from "./ui";

const icons = { bot: Bot, file: FileText, plug: Plug, phone: Phone, workflow: Workflow, server: Server } as const;

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="What I build"
          title={<>AI that solves a real business problem</>}
          text="Not demos that stay demos. These are systems your team uses every day, built to be safe, reliable and easy to hand over."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[s.icon as keyof typeof icons];
            return (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="glass group h-full rounded-2xl p-6 transition hover:-translate-y-1 hover:border-teal/40">
                  <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-teal/20 to-violet/20 p-3 text-teal">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
