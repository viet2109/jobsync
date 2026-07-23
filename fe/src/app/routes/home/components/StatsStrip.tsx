import { motion, useReducedMotion } from "framer-motion";
import type { ReactElement } from "react";

interface Stat {
  value: string;
  label: string;
}

const STATS: Stat[] = [
  { value: "15,000+", label: "Candidates matched" },
  { value: "3,200+", label: "Companies hiring" },
  { value: "94%", label: "Match accuracy" },
  { value: "48h", label: "Avg. time to interview" },
];

export function StatsStrip(): ReactElement {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="border-y border-border-subtle bg-surface/60">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-6 py-12 sm:grid-cols-4 sm:gap-y-0 lg:px-8">
        {STATS.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.5,
              delay: shouldReduceMotion ? 0 : index * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={
              index > 0 ? "border-border-subtle sm:border-l sm:pl-8" : undefined
            }
          >
            <p className="font-mono text-3xl font-bold text-text-primary sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-1 text-sm text-text-tertiary">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
