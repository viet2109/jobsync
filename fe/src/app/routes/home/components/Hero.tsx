import { ButtonLink } from "@/components";
import { ROUTES } from "@/config/routes";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { ReactElement } from "react";
import { MatchPreviewCard } from "./MatchPreviewCard";

const avatarGradients = [
  "from-brand-400 to-brand-600",
  "from-match-400 to-match-600",
  "from-brand-500 to-match-500",
  "from-slate-400 to-slate-600",
];

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Hero(): ReactElement {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
        <motion.div
          variants={shouldReduceMotion ? undefined : container}
          initial={shouldReduceMotion ? undefined : "hidden"}
          animate={shouldReduceMotion ? undefined : "show"}
        >
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-border-default bg-surface/70 px-3 py-1 backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-match-500 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-match-500" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Transparent matching
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-4xl font-bold tracking-tight text-balance text-text-primary sm:text-5xl lg:text-6xl"
          >
            Know your{" "}
            <span className="bg-linear-to-r from-brand-600 to-match-600 bg-clip-text text-transparent">
              match
            </span>{" "}
            before you apply.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-lg text-text-secondary"
          >
            JobSync scores your skills, experience, and goals against real
            openings — and shows you exactly why. No more sending applications
            into the void.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            >
              <ButtonLink
                to={ROUTES.REGISTER}
                variant="primary"
                size="lg"
                className=" shadow-brand"
                rightIcon={<ArrowRight className="size-4" />}
              >
                Find your matches
              </ButtonLink>
            </motion.div>
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            >
              <ButtonLink to={ROUTES.JOBS} variant="outline" size="lg">
                Browse jobs
              </ButtonLink>
            </motion.div>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex items-center gap-3">
            <div className="flex -space-x-2">
              {avatarGradients.map((gradient) => (
                <span
                  key={gradient}
                  className={`size-8 rounded-full bg-linear-to-br ring-2 ring-surface ${gradient}`}
                />
              ))}
            </div>
            <p className="text-sm text-text-tertiary">
              <span className="font-mono font-semibold text-text-primary">
                15,000+
              </span>{" "}
              candidates already matched
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <MatchPreviewCard />
        </motion.div>
      </div>
    </section>
  );
}
