"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Check, Lock, Play, ShieldCheck, X } from "lucide-react";
import { site } from "@/data/site";
import { GitHubIcon } from "./ui";
import type { ProjectWithImage } from "./Projects";

export default function ProjectModal({ p, onClose }: { p: ProjectWithImage; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-white/10 bg-ink-2 sm:rounded-3xl"
        initial={{ y: 40, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 rounded-full bg-ink/80 p-2 text-white backdrop-blur transition hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image} alt={`${p.title} cover`} className="block h-auto w-full" />

        <div className="p-6 sm:p-8">
          <p className="text-xs font-semibold tracking-wider text-teal uppercase">{p.client}</p>
          <h2 id="modal-title" className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            {p.title}
          </h2>
          <p className="mt-2 text-slate-300">{p.tagline}</p>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap gap-3">
            {p.demo && (
              <a
                href={p.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal to-violet px-5 py-2.5 text-sm font-semibold text-ink"
              >
                <Play className="h-4 w-4" /> {p.demoLabel ?? "View demo"}
              </a>
            )}
            {p.code && (
              <a
                href={p.code}
                target="_blank"
                rel="noreferrer"
                className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                <GitHubIcon /> View code {p.codePrivate && <Lock className="h-3.5 w-3.5 text-slate-400" />}
              </a>
            )}
            {(p.confidential || !p.demo) && (
              <a
                href={site.calendly}
                target="_blank"
                rel="noreferrer"
                className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                <CalendarDays className="h-4 w-4" /> Request a walkthrough
              </a>
            )}
          </div>

          {p.codePrivate && (
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-400">
              <Lock className="h-3.5 w-3.5" /> Private repository: access can be shared on request.
            </p>
          )}
          {p.confidential && (
            <div className="mt-4 flex gap-3 rounded-xl border border-amber-300/20 bg-amber-300/5 p-4 text-sm text-amber-100/90">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
              <p>
                Confidential client work. The code and live system cannot be shared, and the image is illustrative. I&apos;m happy to walk you through the
                architecture and approach on a call.
              </p>
            </div>
          )}

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-rose-400/15 bg-rose-400/5 p-5">
              <h3 className="text-sm font-semibold tracking-wider text-rose-300 uppercase">The problem</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{p.problem}</p>
            </div>
            <div className="rounded-2xl border border-teal/20 bg-teal/5 p-5">
              <h3 className="text-sm font-semibold tracking-wider text-teal uppercase">The solution</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{p.solution}</p>
            </div>
          </div>

          {p.versions && (
            <div className="mt-8">
              <h3 className="font-display text-lg font-semibold text-white">Versions</h3>
              <ol className="relative mt-4 space-y-4 border-l border-white/10 pl-6">
                {p.versions.map((v) => (
                  <li key={v.label} className="relative">
                    <span className="absolute top-0.5 -left-[38px] rounded-full bg-violet px-2 py-0.5 text-[11px] font-bold text-white">{v.label}</span>
                    <h4 className="font-semibold text-white">{v.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">{v.text}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {v.stack.map((s) => (
                        <span key={s} className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-slate-300">
                          {s}
                        </span>
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="mt-8">
            <h3 className="font-display text-lg font-semibold text-white">Key features</h3>
            <ul className="mt-3 space-y-2.5">
              {p.features.map((f) => (
                <li key={f} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <h3 className="font-display text-lg font-semibold text-white">Tech stack</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span key={s} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
