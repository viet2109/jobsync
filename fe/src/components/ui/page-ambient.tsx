import { cn } from "@/utils/cn";

export type PageAmbientTone = "brand" | "match" | "warning" | "error" | "neutral";

export interface PageAmbientProps {
  className?: string;
  tone?: PageAmbientTone;
  withOrbs?: boolean;
  withGrid?: boolean;
  intensity?: "soft" | "medium" | "strong";
}

const toneConfig: Record<
  PageAmbientTone,
  {
    top: string;
    orbA: string;
    orbB: string;
    orbC: string;
  }
> = {
  brand: {
    top: "from-primary-subtle/90 via-accent-subtle/25 to-transparent dark:from-primary-subtle/30 dark:via-accent-subtle/10",
    orbA: "bg-brand-400/25 dark:bg-brand-500/15",
    orbB: "bg-match-400/20 dark:bg-match-500/12",
    orbC: "bg-info-500/15 dark:bg-info-500/10",
  },
  match: {
    top: "from-accent-subtle/90 via-primary-subtle/20 to-transparent dark:from-accent-subtle/30 dark:via-primary-subtle/10",
    orbA: "bg-match-400/25 dark:bg-match-500/15",
    orbB: "bg-brand-400/18 dark:bg-brand-500/12",
    orbC: "bg-success-500/12 dark:bg-success-500/10",
  },
  warning: {
    top: "from-warning-subtle/90 via-primary-subtle/15 to-transparent dark:from-warning-subtle/30",
    orbA: "bg-warning-500/20 dark:bg-warning-500/12",
    orbB: "bg-brand-400/15 dark:bg-brand-500/10",
    orbC: "bg-match-400/12 dark:bg-match-500/8",
  },
  error: {
    top: "from-error-subtle/90 via-primary-subtle/10 to-transparent dark:from-error-subtle/30",
    orbA: "bg-error-500/18 dark:bg-error-500/12",
    orbB: "bg-brand-400/12 dark:bg-brand-500/8",
    orbC: "bg-warning-500/10 dark:bg-warning-500/8",
  },
  neutral: {
    top: "from-surface-muted/90 via-primary-subtle/10 to-transparent dark:from-surface-muted/40",
    orbA: "bg-slate-400/15 dark:bg-slate-500/10",
    orbB: "bg-brand-400/10 dark:bg-brand-500/8",
    orbC: "bg-match-400/10 dark:bg-match-500/8",
  },
};

const intensityOpacity: Record<"soft" | "medium" | "strong", string> = {
  soft: "opacity-70",
  medium: "opacity-100",
  strong: "opacity-100",
};

export function PageAmbient({
  className,
  tone = "brand",
  withOrbs = true,
  withGrid = true,
  intensity = "medium",
}: PageAmbientProps) {
  const colors = toneConfig[tone];

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        intensityOpacity[intensity],
        className,
      )}
      aria-hidden="true"
    >
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-112 bg-linear-to-b",
          colors.top,
        )}
      />

      {withOrbs ? (
        <>
          <div
            className={cn(
              "absolute -left-24 top-16 size-72 rounded-full blur-3xl animate-float-slow",
              colors.orbA,
            )}
          />
          <div
            className={cn(
              "absolute -right-16 top-40 size-80 rounded-full blur-3xl animate-float",
              colors.orbB,
            )}
          />
          <div
            className={cn(
              "absolute bottom-10 left-1/3 size-64 -translate-x-1/2 rounded-full blur-3xl animate-float-slow",
              colors.orbC,
            )}
          />
        </>
      ) : null}

      {withGrid ? (
        <div
          className="absolute inset-0 opacity-[0.022] dark:opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            color: "var(--color-text-primary)",
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 20%, black 20%, transparent 75%)",
          }}
        />
      ) : null}

      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-background to-transparent" />
    </div>
  );
}
