"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, Sparkles } from "lucide-react";
import PhoneMockup from "@/components/PhoneMockup";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 md:pt-40">
      {/* background grid + glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-[0.4] mask-fade-bottom" />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <div className="container-px mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 pb-24 lg:grid-cols-2 lg:gap-12 lg:pb-32">
        <div>
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5"
          >
            <Sparkles className="h-3.5 w-3.5 text-accent" strokeWidth={2} />
            <span className="text-[13px] font-medium text-muted">
              AI voice receptionists built for restaurants
            </span>
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-[64px]"
          >
            Never Miss
            <br />
            Another Call.
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-6 max-w-lg text-balance text-lg leading-relaxed text-muted"
          >
            Halliday Systems builds AI voice receptionists that answer every
            customer call 24/7 — taking orders, booking reservations, and
            integrating directly into your restaurant&apos;s operations.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#contact"
              className="focus-ring group inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-[15px] font-medium text-background transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Get Started
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface px-6 py-3.5 text-[15px] font-medium text-foreground transition-all hover:bg-surface-hover"
            >
              <Calendar className="h-4 w-4" strokeWidth={2} />
              Book a Demo
            </a>
          </motion.div>

          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-12 flex items-center gap-8 border-t border-border pt-8"
          >
            <div>
              <p className="text-2xl font-semibold tracking-tight">24/7</p>
              <p className="text-[13px] text-muted">Always answering</p>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <p className="text-2xl font-semibold tracking-tight">&lt;1s</p>
              <p className="text-[13px] text-muted">Response time</p>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <p className="text-2xl font-semibold tracking-tight">0</p>
              <p className="text-[13px] text-muted">Missed orders</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
        >
          <PhoneMockup />
        </motion.div>
      </div>
    </section>
  );
}
