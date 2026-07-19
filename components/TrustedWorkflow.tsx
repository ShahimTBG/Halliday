"use client";

import { motion } from "framer-motion";
import {
  PhoneCall,
  Bot,
  ShoppingBag,
  Monitor,
  ChefHat,
  ArrowDown,
} from "lucide-react";

const flow = [
  {
    icon: PhoneCall,
    title: "Customer Call",
    desc: "A customer calls your restaurant&apos;s existing phone number.",
  },
  {
    icon: Bot,
    title: "Halliday AI",
    desc: "Our voice agent answers instantly and understands the request.",
  },
  {
    icon: ShoppingBag,
    title: "Ordering Platform",
    desc: "The order is structured and routed through your ordering stack.",
  },
  {
    icon: Monitor,
    title: "Restaurant POS",
    desc: "It's entered directly into your point-of-sale system.",
  },
  {
    icon: ChefHat,
    title: "Kitchen Display",
    desc: "Your kitchen sees the ticket — no phone, no relay, no delay.",
  },
];

export default function TrustedWorkflow() {
  return (
    <section id="workflow" className="section-py relative">
      <div className="container-px mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-sm font-medium text-accent"
          >
            Built to fit in, not disrupt
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Halliday integrates into your existing workflow
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-balance text-muted"
          >
            We don&apos;t ask you to change how you operate. Halliday plugs into
            the tools you already use — no rip-and-replace, no retraining
            your staff on a new system.
          </motion.p>
        </div>

        {/* Desktop: horizontal flow */}
        <div className="mt-16 hidden items-stretch justify-between gap-3 md:flex">
          {flow.map((step, i) => (
            <div key={step.title} className="flex flex-1 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex flex-1 flex-col items-center gap-4 rounded-2xl border border-border bg-surface/50 px-4 py-8 text-center transition-colors hover:bg-surface"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background transition-colors group-hover:border-accent/30 group-hover:bg-accent/10">
                  <step.icon
                    className="h-5 w-5 text-foreground transition-colors group-hover:text-accent"
                    strokeWidth={1.75}
                  />
                </div>
                <div>
                  <p className="text-[13px] font-semibold">{step.title}</p>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
              {i < flow.length - 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 + 0.15 }}
                  className="mx-2 flex-shrink-0"
                >
                  <ArrowDown className="h-4 w-4 -rotate-90 text-border" />
                </motion.div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile: vertical flow */}
        <div className="mt-12 flex flex-col items-center gap-2 md:hidden">
          {flow.map((step, i) => (
            <div key={step.title} className="flex w-full flex-col items-center">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex w-full items-center gap-4 rounded-2xl border border-border bg-surface/50 p-4"
              >
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-border bg-background">
                  <step.icon className="h-5 w-5 text-foreground" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-[13px] font-semibold">{step.title}</p>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
              {i < flow.length - 1 && (
                <ArrowDown className="my-1 h-4 w-4 text-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
