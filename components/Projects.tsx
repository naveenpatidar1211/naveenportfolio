"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ArrowUpRight, Lock, Play, ShieldCheck } from "lucide-react";
import { groups, type Project, type ProjectGroup } from "@/data/projects";
import { Reveal, SectionHeading } from "./ui";
import ProjectModal from "./ProjectModal";

export type ProjectWithImage = Project & { image: string };

function Badges({ p }: { p: ProjectWithImage }) {
  return (
    <div className="mb-3 flex flex-wrap gap-2">
      {p.demo && (
        <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-teal">
          <Play className="h-3 w-3" /> Demo
        </span>
      )}
      {p.confidential && (
        <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-amber-300">
          <ShieldCheck className="h-3 w-3" /> Confidential
        </span>
      )}
      {p.codePrivate && (
        <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-300">
          <Lock className="h-3 w-3" /> Code on request
        </span>
      )}
    </div>
  );
}

function FeaturedCard({ p, onOpen, index }: { p: ProjectWithImage; onOpen: () => void; index: number }) {
  return (
    <Reveal delay={index * 0.05}>
      <button
        onClick={onOpen}
        className="glass group block h-full w-full overflow-hidden rounded-3xl text-left transition hover:-translate-y-1 hover:border-teal/40 focus-visible:outline-2 focus-visible:outline-teal"
      >
        <div className="relative overflow-hidden bg-ink">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt={`${p.title} cover`} className="block h-auto w-full transition duration-500 group-hover:scale-[1.03]" loading="lazy" />
        </div>
        <div className="p-6">
          <Badges p={p} />
          <p className="text-xs font-semibold tracking-wider text-teal uppercase">{p.client}</p>
          <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">{p.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.tagline}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {p.stack.slice(0, 5).map((s) => (
              <span key={s} className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-slate-300">
                {s}
              </span>
            ))}
            {p.stack.length > 5 && <span className="px-1 py-0.5 text-xs text-slate-500">+{p.stack.length - 5}</span>}
          </div>
          <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-white group-hover:text-teal">
            Read case study <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </button>
    </Reveal>
  );
}

function CompactCard({ p, onOpen, index }: { p: ProjectWithImage; onOpen: () => void; index: number }) {
  return (
    <Reveal delay={index * 0.05}>
      <button
        onClick={onOpen}
        className="glass group block h-full w-full overflow-hidden rounded-2xl text-left transition hover:-translate-y-1 hover:border-violet/40 focus-visible:outline-2 focus-visible:outline-teal"
      >
        <div className="relative overflow-hidden bg-ink">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt={`${p.title} cover`} className="block h-auto w-full transition duration-500 group-hover:scale-[1.03]" loading="lazy" />
        </div>
        <div className="p-5">
          <Badges p={p} />
          {p.highlight && <p className="text-xs font-semibold text-violet">{p.highlight}</p>}
          <h3 className="mt-1 font-display text-lg font-bold text-white">{p.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{p.tagline}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-white group-hover:text-teal">
            Details <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </button>
    </Reveal>
  );
}

export default function Projects({ projects }: { projects: ProjectWithImage[] }) {
  const [active, setActive] = useState<ProjectWithImage | null>(null);
  const by = (g: ProjectGroup) => projects.filter((p) => p.group === g);

  return (
    <section id="work" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute top-1/3 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-violet/10 blur-[140px]" />
      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Selected work"
          title={
            <>
              Projects that are <span className="text-gradient">live and working</span>
            </>
          }
          text="Each project shows the problem, how I solved it, the stack and a demo where one is available. Client names are kept confidential."
        />

        {(["freelance", "lab", "more"] as ProjectGroup[]).map((g) => (
          <div key={g} className="mb-20 last:mb-0">
            <Reveal className="mb-8 flex flex-col gap-1 border-l-2 border-teal pl-4">
              <h3 className="font-display text-2xl font-bold text-white">{groups[g].title}</h3>
              <p className="text-sm text-slate-400">{groups[g].subtitle}</p>
            </Reveal>
            <div className={g === "freelance" ? "grid gap-6 md:grid-cols-2" : "grid gap-5 sm:grid-cols-2 lg:grid-cols-3"}>
              {by(g).map((p, i) =>
                g === "freelance" ? (
                  <FeaturedCard key={p.slug} p={p} index={i} onOpen={() => setActive(p)} />
                ) : (
                  <CompactCard key={p.slug} p={p} index={i} onOpen={() => setActive(p)} />
                ),
              )}
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>{active && <ProjectModal p={active} onClose={() => setActive(null)} />}</AnimatePresence>
    </section>
  );
}
