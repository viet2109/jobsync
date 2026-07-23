import { cn } from "@/utils/cn";
import { motion, useReducedMotion } from "framer-motion";
import { Clock, MapPin } from "lucide-react";
import type { ReactElement } from "react";

type MatchTier = "excellent" | "good" | "fair" | "low";

interface MatchFactor {
  label: string;
  score: number;
}

const SIZE = 116;
const STROKE = 10;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const OVERALL_SCORE = 96;

const FACTORS: MatchFactor[] = [
  { label: "Skills", score: 97 },
  { label: "Experience", score: 88 },
  { label: "Culture fit", score: 93 },
];

function getMatchTier(score: number): MatchTier {
  if (score >= 90) return "excellent";
  if (score >= 75) return "good";
  if (score >= 60) return "fair";
  return "low";
}

const tierClasses: Record<
  MatchTier,
  { text: string; stroke: string; bar: string }
> = {
  excellent: {
    text: "text-score-excellent",
    stroke: "stroke-score-excellent",
    bar: "bg-score-excellent",
  },
  good: {
    text: "text-score-good",
    stroke: "stroke-score-good",
    bar: "bg-score-good",
  },
  fair: {
    text: "text-score-fair",
    stroke: "stroke-score-fair",
    bar: "bg-score-fair",
  },
  low: {
    text: "text-score-low",
    stroke: "stroke-score-low",
    bar: "bg-score-low",
  },
};

export function MatchPreviewCard(): ReactElement {
  const shouldReduceMotion = useReducedMotion();
  const overallTier = tierClasses[getMatchTier(OVERALL_SCORE)];
  const finalOffset = CIRCUMFERENCE * (1 - OVERALL_SCORE / 100);

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -right-4 -top-4 size-full rotate-3 rounded-3xl border border-border-subtle bg-surface-elevated"
      />

      <motion.div
        className="relative rounded-3xl border border-border-default bg-surface p-6 shadow-2xl sm:p-8 lg:-rotate-1"
        whileHover={shouldReduceMotion ? undefined : { rotate: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-brand-500 to-match-500 text-lg font-bold text-white">
              A
            </div>
            <div>
              <h3 className="font-semibold text-text-primary">
                Senior Frontend Engineer
              </h3>
              <p className="flex items-center gap-1 text-sm text-text-tertiary">
                Acme Labs <span aria-hidden="true">·</span>
                <MapPin className="size-3.5" /> Ho Chi Minh City
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-6 border-t border-border-subtle pt-6">
          <div className="relative shrink-0">
            <svg
              width={SIZE}
              height={SIZE}
              viewBox={`0 0 ${SIZE} ${SIZE}`}
              className="-rotate-90"
            >
              <circle
                cx={SIZE / 2}
                cy={SIZE / 2}
                r={RADIUS}
                strokeWidth={STROKE}
                className="fill-none stroke-border-subtle"
              />
              <motion.circle
                cx={SIZE / 2}
                cy={SIZE / 2}
                r={RADIUS}
                strokeWidth={STROKE}
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                initial={{
                  strokeDashoffset: shouldReduceMotion
                    ? finalOffset
                    : CIRCUMFERENCE,
                }}
                animate={{ strokeDashoffset: finalOffset }}
                transition={{
                  duration: 1.2,
                  ease: [0.16, 1, 0.3, 1],
                  delay: shouldReduceMotion ? 0 : 0.2,
                }}
                className={cn("fill-none", overallTier.stroke)}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.span
                initial={shouldReduceMotion ? undefined : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.6 }}
                className={cn("font-mono text-2xl font-bold", overallTier.text)}
              >
                {OVERALL_SCORE}
              </motion.span>
              <span className="text-[11px] uppercase tracking-wide text-text-tertiary">
                match
              </span>
            </div>
          </div>

          <div className="flex-1 space-y-3">
            {FACTORS.map((factor, i) => {
              const tier = tierClasses[getMatchTier(factor.score)];
              return (
                <div key={factor.label}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-text-secondary">{factor.label}</span>
                    <span className="font-mono text-text-tertiary">
                      {factor.score}
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-surface-muted">
                    <motion.div
                      className={cn("h-full rounded-full", tier.bar)}
                      initial={{
                        width: shouldReduceMotion ? `${factor.score}%` : "0%",
                      }}
                      animate={{ width: `${factor.score}%` }}
                      transition={{
                        duration: 0.8,
                        delay: shouldReduceMotion ? 0 : 0.3 + i * 0.1,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex items-center gap-1.5 text-xs text-text-tertiary">
          <Clock className="size-3.5" />
          Updated just now
        </div>
      </motion.div>
    </div>
  );
}
