"use client";

import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { site, stats } from "@/data/site";

const tags = ["AI Agents", "RAG", "MCP", "Voice AI", "Automation", "FastAPI"];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-teal/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full bg-violet/25 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-5 text-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-slate-300 sm:text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
            </span>
            {site.availability}
          </span>
        </motion.div>

        <motion.p
          className="mt-8 font-display text-lg font-medium text-slate-300"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          Hi, I&apos;m {site.name} · {site.role}
        </motion.p>

        <motion.h1
          className="mx-auto mt-4 max-w-4xl font-display text-4xl leading-tight font-bold text-white sm:text-6xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          I build <span className="text-gradient">AI agents, RAG systems</span> and automations that businesses use every day.
        </motion.h1>

        <motion.p
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
        >
          {site.intro}
        </motion.p>

        <motion.div
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal to-violet px-6 py-3 font-semibold text-ink shadow-lg shadow-teal/20 transition hover:shadow-teal/40"
          >
            See my work <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
          <a
            href={site.calendly}
            target="_blank"
            rel="noreferrer"
            className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-white transition hover:bg-white/10"
          >
            <CalendarDays className="h-4 w-4" /> Book a free 30-min call
          </a>
        </motion.div>

        <motion.div
          className="mt-8 flex flex-wrap justify-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          {tags.map((t) => (
            <span key={t} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">
              {t}
            </span>
          ))}
        </motion.div>

        <motion.div
          className="mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {stats.map((s) => (
            <div key={s.label} className="glass rounded-2xl px-3 py-5">
              <div className="font-display text-xl font-bold whitespace-nowrap text-white sm:text-3xl">{s.value}</div>
              <div className="mt-1 text-xs text-slate-400 sm:text-sm">{s.label}</div>
            </div>
          ))}
        </motion.div>

        <p className="mt-6 inline-flex items-center gap-1.5 text-sm text-slate-500">
          <MapPin className="h-4 w-4" /> {site.location}
        </p>
      </div>
    </section>
  );
}
