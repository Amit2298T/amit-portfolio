"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="
        relative flex min-h-[100svh] items-center overflow-x-clip
        pb-16 pt-24
        sm:overflow-hidden sm:pt-28
        md:pb-20 md:pt-32
        lg:pb-16 lg:pt-32
      "
    >
      {/* Background glow */}
      <div className="glow-purple left-[28%] top-[-8rem] -translate-x-1/2 opacity-70" />
      <div className="glow-cyan -right-40 top-[25%]" />

      {/* Subtle grid */}
      <div
        className="
          pointer-events-none absolute inset-0
          bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)]
          bg-[size:70px_70px]
          [mask-image:linear-gradient(to_bottom,black,transparent_82%)]
        "
      />

      <div className="site-container relative z-10">
        <div
          className="
            grid items-center gap-10
            sm:gap-14
            lg:grid-cols-[1.06fr_0.94fr]
            lg:gap-12
          "
        >
          {/* =====================================================
              LEFT CONTENT
          ====================================================== */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="
                mx-auto inline-flex items-center gap-2
                rounded-full border border-white/[0.08]
                bg-white/[0.035]
                px-3 py-2
                font-mono text-[10px] font-medium
                uppercase tracking-[0.16em]
                text-[var(--primary-bright)]
                lg:mx-0
              "
            >
              <Sparkles size={12} />
              Full-stack developer · India
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                mx-auto mt-7 max-w-[760px]
                text-[clamp(3rem,4.6vw,5.4rem)]
                font-[650]
                leading-[0.96]
                tracking-[-0.055em]
                lg:mx-0
              "
            >
              I build products that{" "}
              <span className="text-gradient">
                work beyond the UI.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.17,
              }}
              className="
                mx-auto mt-7 max-w-[590px]
                text-[15px] leading-7
                text-[var(--foreground-muted)]
                sm:text-base
                lg:mx-0
              "
            >
              Production-style web applications from polished interfaces to
              authentication, databases, APIs, AI workflows and deployment.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.25,
              }}
              className="
                mt-8 flex flex-wrap justify-center gap-3
                lg:justify-start
              "
            >
              <Link href="#work" className="button-primary">
                Explore work
                <ArrowDownRight size={16} />
              </Link>

              <Link
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="button-secondary"
              >
                GitHub
                <ArrowUpRight size={14} />
              </Link>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.7,
                delay: 0.38,
              }}
              className="
                mt-8 font-mono text-[9px]
                uppercase tracking-[0.2em]
                text-[var(--foreground-subtle)]
              "
            >
              Amit Thombare
            </motion.p>
          </div>

          {/* =====================================================
              RIGHT PRODUCT COMPOSITION
          ====================================================== */}
          <motion.div
            initial={{
              opacity: 0,
              y: 26,
              scale: 0.98,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: 0.8,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              relative mx-auto
              w-full max-w-[590px]
            "
          >
            {/* Inner glow */}
            <div
              className="
                pointer-events-none
                absolute left-1/2 top-1/2
                h-[65%] w-[70%]
                -translate-x-1/2 -translate-y-1/2
                rounded-full
                bg-[rgba(98,85,255,0.12)]
                blur-[90px]
              "
            />

            {/* Main browser */}
            <div className="glass-panel relative overflow-hidden p-3 sm:p-4">
              {/* Browser top bar */}
              <div
                className="
                  flex items-center justify-between
                  border-b border-white/[0.06]
                  px-2 pb-3
                "
              >
                <div className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#ff6b6b]/70" />
                  <span className="h-2 w-2 rounded-full bg-[#ffd166]/70" />
                  <span className="h-2 w-2 rounded-full bg-[#62d9a5]/70" />
                </div>

                <span
                  className="
                    font-mono text-[7px]
                    uppercase tracking-[0.16em]
                    text-[var(--foreground-subtle)]
                  "
                >
                  Building production systems
                </span>
              </div>

              <div className="grid gap-3 pt-3 sm:grid-cols-[0.78fr_1.42fr]">
                {/* SMALL PROJECT CARDS */}
                <div className="grid grid-cols-2 gap-2.5 sm:block sm:space-y-3">
                  {/* Tripzy */}
                  <div
                    className="
                      rounded-xl
                      border border-white/[0.07]
                      bg-[#090d1b]
                      p-3 sm:p-4
                    "
                  >
                    <p
                      className="
                        font-mono text-[7px]
                        uppercase tracking-[0.15em]
                        text-[#64d7ff]
                      "
                    >
                      Tripzy
                    </p>

                    <p className="mt-2 text-[13px] font-medium text-white">
                      Booking →
                      <br />
                      check-in
                    </p>

                    <div className="mt-4 flex items-center gap-1.5">
                      <span className="h-1.5 w-8 rounded-full bg-[#64d7ff]" />
                      <span className="h-1.5 w-4 rounded-full bg-white/10" />
                      <span className="h-1.5 w-4 rounded-full bg-white/10" />
                    </div>
                  </div>

                  {/* Sweet Delights */}
                  <div
                    className="
                      rounded-xl
                      border border-white/[0.07]
                      bg-[#090d1b]
                      p-3 sm:p-4
                    "
                  >
                    <p
                      className="
                        font-mono text-[7px]
                        uppercase tracking-[0.15em]
                        text-[#ff83ad]
                      "
                    >
                      Sweet Delights
                    </p>

                    <p className="mt-2 text-[13px] font-medium">
                      Storefront →
                      <br />
                      checkout
                    </p>
                  </div>
                </div>

                {/* INTERVUEAI */}
                <div
                  className="
                    rounded-xl
                    border border-white/[0.07]
                    bg-[#0a0f20]
                    p-4
                    sm:p-5
                  "
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-semibold">
                        IntervueAI
                      </p>

                      <p
                        className="
                          mt-1 text-[9px]
                          text-[var(--foreground-subtle)]
                        "
                      >
                        Interview Coach
                      </p>
                    </div>

                    <span
                      className="
                        rounded-full
                        border border-[#8272ff]/20
                        bg-[#8272ff]/10
                        px-2 py-1
                        font-mono text-[7px]
                        uppercase tracking-[0.12em]
                        text-[#a89cff]
                      "
                    >
                      AI SaaS
                    </span>
                  </div>

                  {/* Dashboard stats */}
                  <div className="mt-5 grid grid-cols-[1fr_0.9fr] gap-3">
                    <div
                      className="
                        rounded-lg
                        bg-white/[0.025]
                        p-3
                      "
                    >
                      <p
                        className="
                          text-[8px]
                          text-[var(--foreground-subtle)]
                        "
                      >
                        Practice Session
                      </p>

                      <p className="mt-2 text-[10px] font-medium">
                        Technical · 5 questions
                      </p>

                      <div
                        className="
                          mt-4 h-1.5
                          overflow-hidden rounded-full
                          bg-white/[0.07]
                        "
                      >
                        <div
                          className="
                            h-full w-[68%]
                            rounded-full
                            bg-gradient-to-r
                            from-[#8b7cff]
                            to-[#55d8ff]
                          "
                        />
                      </div>

                      <p
                        className="
                          mt-2 font-mono
                          text-[6px]
                          text-[var(--foreground-subtle)]
                        "
                      >
                        Progress 68%
                      </p>
                    </div>

                    <div
                      className="
                        rounded-lg
                        border border-white/[0.06]
                        bg-[#080c19]
                        p-3
                      "
                    >
                      <p
                        className="
                          text-[7px]
                          uppercase tracking-[0.12em]
                          text-[var(--foreground-subtle)]
                        "
                      >
                        Performance
                      </p>

                      <p className="mt-2 text-xl font-semibold text-[#a89cff]">
                        78%
                      </p>

                      <div className="mt-3 space-y-1.5">
                        <span className="block h-1.5 w-full rounded-full bg-[#8b7cff]" />
                        <span className="block h-1.5 w-[82%] rounded-full bg-[#55d8ff]" />
                        <span className="block h-1.5 w-[68%] rounded-full bg-[#62d9a5]" />
                      </div>
                    </div>
                  </div>

                  {/* Bottom modules */}
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {["Analytics", "Practice", "Feedback"].map((item) => (
                      <div
                        key={item}
                        className="
                          rounded-lg
                          border border-white/[0.05]
                          bg-white/[0.02]
                          px-2 py-2.5
                          text-center
                          font-mono text-[6px]
                          uppercase tracking-[0.08em]
                          text-[var(--foreground-subtle)]
                        "
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Tripzy label */}
            <div
              className="
                absolute -left-3 top-[27%]
                hidden
                rounded-xl
                border border-white/[0.08]
                bg-[#0b1021]/95
                px-3 py-2
                shadow-xl
                backdrop-blur-xl
                sm:block
              "
            >
              <p
                className="
                  font-mono text-[6px]
                  uppercase tracking-[0.12em]
                  text-[#55d8ff]
                "
              >
                Booking system
              </p>

              <p className="mt-1 text-[9px] font-medium">
                Tripzy
              </p>
            </div>

            {/* Floating Sweet Delights label */}
            <div
              className="
                absolute bottom-[14%] left-[22%]
                hidden
                rounded-xl
                border border-white/[0.08]
                bg-[#0b1021]/95
                px-3 py-2
                shadow-xl
                backdrop-blur-xl
                sm:block
              "
            >
              <p
                className="
                  font-mono text-[6px]
                  uppercase tracking-[0.12em]
                  text-[#ff83ad]
                "
              >
                Commerce
              </p>

              <p className="mt-1 text-[9px] font-medium">
                Sweet Delights
              </p>
            </div>

            <p
              className="
                mt-4 text-center
                font-mono text-[7px]
                uppercase tracking-[0.16em]
                text-[var(--foreground-subtle)]
              "
            >
              Auth · APIs · SQL · AI · Deployment
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
