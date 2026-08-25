"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Braces,
  Cloud,
  Database,
  DraftingCompass,
  Layers3,
  Server,
  ShieldCheck,
} from "lucide-react";

const focusAreas = [
  { label: "Frontend systems", icon: Braces },
  { label: "Backend APIs", icon: Server },
  { label: "Databases", icon: Database },
  { label: "Authentication", icon: ShieldCheck },
  { label: "AI integrations", icon: Bot },
  { label: "Deployment", icon: Cloud },
];

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
} as const;

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section overflow-hidden scroll-mt-24"
    >
      <div className="glow-purple -right-72 top-1/3 opacity-40" />

      <div className="site-container relative z-10">
        <motion.header {...reveal} className="max-w-3xl">
          <p className="eyebrow">About the work</p>
          <h2 id="about-title" className="section-title mt-5">
            How I approach <span className="text-gradient">software.</span>
          </h2>
          <p className="section-description mt-6">
            I bring a mechanical-design mindset to full-stack engineering:
            understand the parts, connect them deliberately, and make the whole
            system work.
          </p>
        </motion.header>

        <div className="mt-12 grid gap-5 sm:gap-4 lg:grid-cols-12 lg:grid-rows-2">
          <motion.article
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.06 }}
            className="glass-panel relative overflow-hidden p-6 sm:p-8 lg:col-span-7 lg:row-span-2"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-[rgba(139,124,255,0.10)] blur-3xl" />

            <div className="relative flex h-full flex-col">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-[var(--primary-bright)]">
                <DraftingCompass size={20} strokeWidth={1.7} aria-hidden="true" />
              </div>

              <p className="mt-8 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--foreground-subtle)]">
                The transition
              </p>
              <h3 className="mt-3 max-w-xl text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                Mechanical design to full-stack engineering
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--foreground-muted)] sm:text-[15px]">
                The discipline changed. The instinct did not: think in systems,
                account for constraints, and turn ideas into dependable outcomes.
              </p>

              <div className="mt-10 grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr] lg:mt-auto lg:pt-10">
                <div className="rounded-xl border border-white/[0.07] bg-[#090d1b] p-4">
                  <span className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--foreground-subtle)] sm:inline">
                    Foundation
                  </span>
                  <p className="text-sm font-medium sm:mt-2">Designing physical systems</p>
                </div>
                <ArrowRight
                  size={17}
                  className="mx-auto rotate-90 text-[var(--primary-bright)] sm:rotate-0"
                  aria-hidden="true"
                />
                <div className="rounded-xl border border-[rgba(85,216,255,0.12)] bg-[rgba(85,216,255,0.035)] p-4">
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--cyan)]">
                    Now building
                  </span>
                  <p className="mt-2 text-sm font-medium">Complete digital products</p>
                </div>
              </div>
            </div>
          </motion.article>

          <motion.article
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.12 }}
            className="card p-6 sm:p-7 lg:col-span-5"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.035] text-[var(--cyan)]">
                <Layers3 size={18} strokeWidth={1.7} aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-[var(--foreground-subtle)]">
                  Current focus
                </p>
                <h3 className="mt-1 text-lg font-semibold tracking-[-0.02em]">
                  The complete product stack
                </h3>
              </div>
            </div>

            <ul className="mt-6 grid grid-cols-2 gap-2" aria-label="Current focus areas">
              {focusAreas.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.025] px-3 py-2.5 text-xs text-[var(--foreground-muted)]"
                >
                  <Icon size={13} className="shrink-0 text-[var(--primary-bright)]" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </motion.article>

          <motion.article
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.18 }}
            className="card flex flex-col justify-between p-6 sm:p-7 lg:col-span-5"
          >
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-[var(--primary-bright)]">
                Engineering mindset
              </p>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.025em] sm:text-2xl">
                Beyond polished interfaces.
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--foreground-muted)]">
                I build production-style, job-ready products where the frontend,
                data, logic, security, and deployment work as one system.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--foreground-subtle)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)] shadow-[0_0_12px_rgba(98,217,165,0.7)]" />
              Built to work end to end
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
