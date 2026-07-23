import { motion, useReducedMotion } from "framer-motion";
import type { ReactElement } from "react";

interface Step {
  number: string;
  title: string;
  description: string;
}

const STEPS: Step[] = [
  {
    number: "01",
    title: "Build your profile",
    description:
      "Add your skills, experience, and what you're looking for next. Takes about 10 minutes.",
  },
  {
    number: "02",
    title: "Get scored, not just listed",
    description:
      "Every open role is scored against your profile — skills, experience, and culture fit.",
  },
  {
    number: "03",
    title: "Apply already knowing you fit",
    description:
      "See the exact breakdown behind every match before you send a single application.",
  },
];

export function HowItWorks(): ReactElement {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            From profile to interview in three steps
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : index * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              className="relative overflow-hidden rounded-2xl border border-border-subtle bg-surface p-8"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-6 select-none font-mono text-8xl font-bold text-slate-100 dark:text-slate-800/60"
              >
                {step.number}
              </span>
              <div className="relative">
                <h3 className="text-lg font-semibold text-text-primary">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-text-secondary">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
