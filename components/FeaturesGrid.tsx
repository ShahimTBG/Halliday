"use client";

import { motion } from "framer-motion";
import {
  PhoneIncoming,
  UtensilsCrossed,
  CalendarCheck,
  MessageCircleQuestion,
  Globe,
  Plug,
} from "lucide-react";

const features = [
  {
    icon: PhoneIncoming,
    title: "24/7 Call Answering",
    desc: "Every call gets picked up instantly — during rush, after close, or on your busiest Friday night.",
  },
  {
    icon: UtensilsCrossed,
    title: "Phone Order Automation",
    desc: "Halliday takes full orders over the phone and sends them straight to your kitchen, accurately.",
  },
  {
    icon: CalendarCheck,
    title: "Reservations",
    desc: "Bookings are captured, confirmed, and synced to your table management system automatically.",
  },
  {
    icon: MessageCircleQuestion,
    title: "Customer FAQs",
    desc: "Hours, menu items, allergens, parking — answered instantly without pulling staff off the line.",
  },
  {
    icon: Globe,
    title: "Multilingual Support",
    desc: "Halliday speaks fluently with customers in the languages your community actually calls in.",
  },
  {
    icon: Plug,
    title: "POS Integrations",
    desc: "Native integrations with the systems you already run — no new hardware, no new logins.",
  },
];

export default function FeaturesGrid() {
  return (
    <section id="features" className="section-py relative">
      <div className="container-px mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-sm font-medium text-accent"
          >
            Everything the front of house needs
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            One AI receptionist. Every call handled.
          </motion.h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface/40 p-7 transition-colors hover:border-accent/30 hover:bg-surface hover:shadow-card-hover"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent/0 blur-2xl transition-colors duration-500 group-hover:bg-accent/10" />
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background transition-colors group-hover:border-accent/30 group-hover:bg-accent/10">
                <feature.icon
                  className="h-5 w-5 text-foreground transition-colors group-hover:text-accent"
                  strokeWidth={1.75}
                />
              </div>
              <h3 className="mt-5 text-[15px] font-semibold">{feature.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
