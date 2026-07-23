import { motion, useReducedMotion } from "framer-motion";
import { Eye, Handshake, Lock, Radar, ShieldCheck, Target } from "lucide-react";
import type { ComponentType, ReactElement } from "react";

interface Feature {
  icon: ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

const FEATURES: Feature[] = [
  {
    icon: Eye,
    title: "Transparent scores",
    description:
      "See exactly which skills, experience, and signals make up every match percentage.",
  },
  {
    icon: Target,
    title: "Skill gap insights",
    description:
      "Know precisely what's missing for the roles you actually want, before you apply.",
  },
  {
    icon: Radar,
    title: "Live application tracking",
    description:
      "Follow every application in real time, from submitted to interview.",
  },
  {
    icon: ShieldCheck,
    title: "Verified companies",
    description:
      "Every employer profile is reviewed before a single role goes live.",
  },
  {
    icon: Lock,
    title: "Privacy controls",
    description:
      "Decide exactly who can see your profile, and when you're visible to recruiters.",
  },
  {
    icon: Handshake,
    title: "Matching goes both ways",
    description:
      "Companies see your fit score too, so outreach is never a cold message.",
  },
];

export function Features(): ReactElement {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-surface-muted/50 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
            Why JobSync
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            Built so nobody applies blind
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, description }, index) => (
            <motion.div
              key={title}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : (index % 3) * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <motion.div
                whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="flex size-10 items-center justify-center rounded-xl bg-primary-subtle text-primary"
              >
                <Icon className="size-5" />
              </motion.div>
              <h3 className="mt-4 font-semibold text-text-primary">{title}</h3>
              <p className="mt-2 text-sm text-text-secondary">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
