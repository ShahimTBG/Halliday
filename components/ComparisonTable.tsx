"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const rows = [
  { label: "Voicemail", halliday: true, other: false },
  { label: "Missed calls", halliday: true, other: false },
  { label: "Manual order entry", halliday: true, other: false },
  { label: "Hold times", halliday: true, other: false },
  { label: "Staff interruptions", halliday: true, other: false },
  { label: "24/7 availability", halliday: true, other: false },
];

export default function ComparisonTable() {
  return (
    <section className="section-py relative">
      <div className="container-px mx-auto max-w-4xl">
        <div className="mx-auto max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-sm font-medium text-accent"
          >
            The difference is obvious
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Why restaurants choose Halliday
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 overflow-hidden rounded-2xl border border-border bg-surface/40 shadow-card"
        >
          {/* Header row */}
          <div className="grid grid-cols-3 border-b border-border">
            <div className="px-5 py-4 sm:px-6">
              <span className="text-[13px] font-medium text-muted">Capability</span>
            </div>
            <div className="border-x border-border bg-accent/5 px-5 py-4 text-center sm:px-6">
              <span className="text-[13px] font-semibold text-accent">Halliday</span>
            </div>
            <div className="px-5 py-4 text-center sm:px-6">
              <span className="text-[13px] font-medium text-muted">Without it</span>
            </div>
          </div>

          {rows.map((row, i) => (
            <motion.div
              key={row.label}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className={`grid grid-cols-3 ${
                i !== rows.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <div className="flex items-center px-5 py-4 sm:px-6">
                <span className="text-[13.5px] text-foreground">{row.label}</span>
              </div>
              <div className="flex items-center justify-center border-x border-border bg-accent/5 px-5 py-4 sm:px-6">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/15">
                  <Check className="h-3.5 w-3.5 text-accent" strokeWidth={2.5} />
                </span>
              </div>
              <div className="flex items-center justify-center px-5 py-4 sm:px-6">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500/10">
                  <X className="h-3.5 w-3.5 text-red-500/70" strokeWidth={2.5} />
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <p className="mt-4 text-center text-[12.5px] text-muted">
          &ldquo;Without it&rdquo; reflects the default experience most restaurants face with
          voicemail and manual phone handling.
        </p>
      </div>
    </section>
  );
}
