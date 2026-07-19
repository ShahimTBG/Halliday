"use client";

import { motion } from "framer-motion";
import { PhoneForwarded, SlidersHorizontal, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: PhoneForwarded,
    title: "Connect your phone",
    desc: "Forward your existing restaurant line to Halliday in minutes — keep your current number, no new hardware required.",
  },
  {
    number: "02",
    icon: SlidersHorizontal,
    title: "Customize your restaurant",
    desc: "Add your menu, hours, and house rules. Halliday learns how your restaurant actually talks to customers.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Start taking automated orders",
    desc: "Go live and let Halliday answer calls, take orders, and book tables — while your staff stays focused on the floor.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-py relative">
      <div className="container-px mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-sm font-medium text-accent"
          >
            Live in days, not months
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            How it works
          </motion.h2>
        </div>

        <div className="relative mt-16 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          <div className="pointer-events-none absolute left-0 right-0 top-[52px] hidden h-px bg-border md:block" />
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative flex flex-col items-start rounded-2xl border border-border bg-surface/40 p-7"
            >
              <div className="relative z-10 mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-background shadow-soft">
                <step.icon className="h-6 w-6 text-accent" strokeWidth={1.75} />
              </div>
              <span className="text-xs font-medium text-muted">{step.number}</span>
              <h3 className="mt-2 text-lg font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
