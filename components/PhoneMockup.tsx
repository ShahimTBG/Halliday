"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Phone, CheckCircle2, Mic } from "lucide-react";

type Step = 0 | 1 | 2 | 3;

export default function PhoneMockup() {
  const [step, setStep] = useState<Step>(0);

  useEffect(() => {
    const sequence: { step: Step; delay: number }[] = [
      { step: 0, delay: 600 },
      { step: 1, delay: 1800 },
      { step: 2, delay: 2400 },
      { step: 3, delay: 2600 },
    ];
    let timeouts: ReturnType<typeof setTimeout>[] = [];
    let cumulative = 0;

    function run() {
      setStep(0);
      cumulative = 0;
      sequence.forEach(({ step: s, delay }) => {
        cumulative += delay;
        timeouts.push(setTimeout(() => setStep(s), cumulative));
      });
      timeouts.push(setTimeout(run, cumulative + 3200));
    }

    run();
    return () => timeouts.forEach(clearTimeout);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-sm">
      {/* Ambient glow */}
      <div className="absolute -inset-10 -z-10 rounded-full bg-accent/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 24, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        className="relative overflow-hidden rounded-[2.25rem] border border-border bg-surface/60 shadow-card backdrop-blur-xl"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-accent/10">
              <Phone className="h-3.5 w-3.5 text-accent" strokeWidth={2} />
              <span className="absolute inset-0 animate-pulse-ring rounded-full border border-accent/40" />
            </div>
            <div>
              <p className="text-[13px] font-medium leading-none">Halliday AI</p>
              <p className="mt-1 text-[11px] text-muted">Incoming call · 00:12</p>
            </div>
          </div>
          <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
        </div>

        {/* Conversation */}
        <div className="flex min-h-[280px] flex-col justify-end gap-3 px-5 py-6">
          <AnimatePresence>
            {step >= 0 && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-surface border border-border px-4 py-2.5"
              >
                <p className="text-[13px] leading-snug text-foreground">
                  &ldquo;I&apos;d like two cheeseburgers and fries.&rdquo;
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {step >= 1 && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mr-auto max-w-[80%] rounded-2xl rounded-tl-sm bg-accent px-4 py-2.5 shadow-glow"
              >
                <p className="text-[13px] leading-snug text-white">
                  &ldquo;Absolutely. Anything else today?&rdquo;
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {step >= 2 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="mx-auto mt-1 flex items-center gap-1 text-[11px] text-muted"
              >
                <span className="inline-flex gap-0.5">
                  <span className="h-1 w-1 animate-bounce rounded-full bg-muted [animation-delay:0ms]" />
                  <span className="h-1 w-1 animate-bounce rounded-full bg-muted [animation-delay:150ms]" />
                  <span className="h-1 w-1 animate-bounce rounded-full bg-muted [animation-delay:300ms]" />
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {step >= 3 && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="mx-auto flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1.5"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" strokeWidth={2} />
                <span className="text-[12px] font-medium text-emerald-600 dark:text-emerald-400">
                  Order sent to POS
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom bar */}
        <div className="flex items-center justify-center gap-2 border-t border-border px-5 py-4">
          <Mic className="h-3.5 w-3.5 text-muted" strokeWidth={2} />
          <div className="flex items-end gap-0.5">
            {[6, 10, 4, 14, 8, 12, 6, 9].map((h, i) => (
              <motion.span
                key={i}
                animate={{ height: [h, h + 6, h] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  delay: i * 0.08,
                  ease: "easeInOut",
                }}
                className="w-[2.5px] rounded-full bg-muted/50"
                style={{ height: h }}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Floating badge */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-6 -top-6 hidden rounded-2xl border border-border bg-background px-4 py-3 shadow-card md:block"
      >
        <p className="text-[11px] text-muted">Answered in</p>
        <p className="text-lg font-semibold tracking-tight">0.8s</p>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-background px-4 py-3 shadow-card md:block"
      >
        <p className="text-[11px] text-muted">Calls answered today</p>
        <p className="text-lg font-semibold tracking-tight">247</p>
      </motion.div>
    </div>
  );
}
