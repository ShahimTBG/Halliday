"use client";

import { motion } from "framer-motion";
import { CircuitBoard, BadgeCheck, Sparkles } from "lucide-react";

const integrations = [
  {
    name: "Brink POS",
    icon: CircuitBoard,
    status: "Planned integration",
  },
  {
    name: "ItsaCheckmate",
    icon: BadgeCheck,
    status: "Planned integration",
  },
];

export default function Integrations() {
  return (
    <section id="integrations" className="section-py relative">
      <div className="container-px mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-sm font-medium text-accent"
          >
            Built to work with your stack
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Designed to fit into your existing workflow.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-balance text-muted"
          >
            We&apos;re building planned integration support with Brink POS and
            ItsaCheckmate, so orders and reservations can sync directly into
            the systems your restaurant already runs on.
          </motion.p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
          {integrations.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -3 }}
              className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-surface/40 px-6 py-10 text-center transition-colors hover:border-accent/20 hover:bg-surface"
            >
              <item.icon
                className="h-7 w-7 text-muted transition-colors group-hover:text-accent"
                strokeWidth={1.5}
              />
              <span className="text-[14px] font-medium text-foreground">
                {item.name}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-muted">
                <Sparkles className="h-3 w-3 text-accent" strokeWidth={2} />
                {item.status}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 text-center text-[12.5px] text-muted"
        >
          Have a POS or ordering platform you&apos;d like to see supported?{" "}
          <a href="#contact" className="focus-ring rounded-sm text-accent underline underline-offset-2">
            Let us know
          </a>
          .
        </motion.p>
      </div>
    </section>
  );
}
