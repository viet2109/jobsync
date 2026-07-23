import { ROUTES } from "@/config/routes";
import { cn } from "@/utils/cn";
import { motion } from "framer-motion";
import { ArrowLeft, Home, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button, ButtonLink } from "./button";
import { Logo } from "./logo";
import { PageAmbient, type PageAmbientTone } from "./page-ambient";

export interface StatusPageAction {
  label: string;
  to?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "gradient";
  icon?: LucideIcon;
}

export interface StatusPageProps {
  code: string;
  title: string;
  description: string;
  tone?: PageAmbientTone;
  icon: LucideIcon;
  badge?: string;
  hints?: readonly string[];
  actions?: readonly StatusPageAction[];
  /** Đường dẫn logo / fallback home — route layer quyết định (auth-aware). */
  homeTo?: string;
  homeLabel?: string;
  visual?: ReactNode;
  visualEyebrow?: string;
  className?: string;
}

const easeOut = [0.16, 1, 0.3, 1] as const;

const fadeIn = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: easeOut },
  },
};

/**
 * Shared presentational status page — KHÔNG import features.
 * Auth-aware home path / actions do route (app layer) truyền vào.
 */
export function StatusPage({
  code,
  title,
  description,
  tone = "brand",
  icon: Icon,
  badge,
  hints = [],
  actions,
  homeTo = ROUTES.HOME,
  homeLabel = "JobSync — Trang chủ",
  visual,
  visualEyebrow,
  className,
}: StatusPageProps) {
  const resolvedActions: readonly StatusPageAction[] = actions ?? [
    {
      label: "Về trang chủ",
      to: homeTo,
      variant: "gradient",
      icon: Home,
    },
    {
      label: "Quay lại",
      onClick: () => window.history.back(),
      variant: "secondary",
      icon: ArrowLeft,
    },
  ];

  return (
    <main
      className={cn(
        "relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10 text-text-secondary",
        className,
      )}
    >
      <PageAmbient tone={tone} intensity="strong" />

      <motion.section
        className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-border-default/80 bg-surface/80 shadow-2xl backdrop-blur-2xl"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: easeOut }}
      >
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand-400/50 to-transparent" />

        <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            className="p-7 sm:p-10 lg:p-12"
            variants={fadeIn}
            initial="hidden"
            animate="show"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                to={homeTo}
                className="inline-flex items-center"
                aria-label={homeLabel}
              >
                <Logo
                  variant="horizontal"
                  className="h-7 w-auto max-w-38 sm:h-8"
                />
              </Link>
              {badge ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-border-default bg-surface-muted/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-text-tertiary">
                  <span className="size-1.5 rounded-full bg-primary" />
                  {badge}
                </span>
              ) : null}
            </div>

            <div className="mt-8">
              <div className="flex items-center gap-2.5">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-brand-600 to-match-500 text-white">
                  <Icon className="size-4.5" />
                </div>
                <p className="font-mono text-sm font-semibold tracking-wider text-primary">
                  Lỗi {code}
                </p>
              </div>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-[2.55rem] lg:leading-tight">
                {title}
              </h1>
            </div>

            <p className="mt-6 max-w-xl text-base leading-7 text-text-secondary sm:text-lg">
              {description}
            </p>

            {hints.length > 0 ? (
              <ul className="mt-7 space-y-3">
                {hints.map((hint) => (
                  <li
                    key={hint}
                    className="flex items-start gap-3 rounded-xl border border-border-default/80 bg-surface-muted/50 px-4 py-3 text-sm leading-6 text-text-secondary"
                  >
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-linear-to-r from-brand-500 to-match-500" />
                    <span>{hint}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {resolvedActions.map((action) => {
                const ActionIcon = action.icon;
                const icon = ActionIcon ? (
                  <ActionIcon className="size-4" />
                ) : undefined;

                if (action.to) {
                  return (
                    <ButtonLink
                      key={action.label}
                      to={action.to}
                      variant={action.variant ?? "primary"}
                      size="lg"
                      className="justify-center"
                      leftIcon={icon}
                    >
                      {action.label}
                    </ButtonLink>
                  );
                }

                return (
                  <Button
                    key={action.label}
                    type="button"
                    onClick={action.onClick}
                    variant={action.variant ?? "secondary"}
                    size="lg"
                    className="justify-center"
                    leftIcon={icon}
                  >
                    {action.label}
                  </Button>
                );
              })}
            </div>
          </motion.div>

          <div className="relative border-t border-border-default bg-linear-to-br from-primary-subtle/60 via-surface-muted/40 to-accent-subtle/50 p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-10">
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 30% 20%, oklch(0.59 0.195 235 / 0.18), transparent 45%), radial-gradient(circle at 70% 80%, oklch(0.68 0.17 162 / 0.16), transparent 40%)",
              }}
              aria-hidden="true"
            />
            <div className="relative flex h-full min-h-80 flex-col justify-between gap-6">
              {visual ?? (
                <DefaultStatusVisual code={code} eyebrow={visualEyebrow} />
              )}
            </div>
          </div>
        </div>
      </motion.section>
    </main>
  );
}

function DefaultStatusVisual({
  code,
  eyebrow = "JobSync",
}: {
  code: string;
  eyebrow?: string;
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-tertiary">
        {eyebrow}
      </p>
      <p className="mt-3 font-mono text-7xl font-bold tracking-tighter text-text-primary/90 sm:text-8xl">
        {code}
      </p>
    </div>
  );
}
