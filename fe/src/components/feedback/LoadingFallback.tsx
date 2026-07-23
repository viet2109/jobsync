import { Logo } from "@/components/ui";
import { cn } from "@/utils/cn";
import { motion } from "framer-motion";

export interface LoadingFallbackProps {
  className?: string;
  description?: string;
  message?: string;
}

const previewRows = [
  { width: "w-[82%]", tone: "from-brand-500/20" },
  { width: "w-[64%]", tone: "from-match-500/20" },
  { width: "w-[74%]", tone: "from-info-500/20" },
];

export function LoadingFallback({
  className,
  description = "JobSync đang chuẩn bị dữ liệu và đồng bộ trải nghiệm cho bạn.",
  message = "Đang tải nội dung",
}: LoadingFallbackProps) {
  return (
    <main
      className={cn(
        "relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10 text-text-secondary",
        className,
      )}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div
        className="absolute inset-0 opacity-[0.018] dark:opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          color: "var(--color-text-primary)",
        }}
        aria-hidden="true"
      />

      <div
        className="absolute inset-x-0 top-0 h-48 bg-linear-to-b from-primary-subtle/80 to-transparent dark:from-primary-subtle/30"
        aria-hidden="true"
      />

      <motion.section
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-border-default bg-surface/90 shadow-xl backdrop-blur-xl"
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="h-1 overflow-hidden bg-surface-muted">
          <motion.div
            className="h-full w-1/2 rounded-r-full bg-linear-to-r from-brand-500 via-match-500 to-brand-500"
            animate={{ x: ["-100%", "220%"] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="mb-7 flex items-center gap-4">
            <div className="relative flex h-12 w-22 shrink-0 items-center justify-center">
              <Logo
                variant="mark"
                adaptive={false}
                className="h-12 w-auto max-w-full"
              />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                JobSync
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-text-primary">
                {message}
              </h1>
            </div>
          </div>

          <p className="mb-8 text-sm leading-6 text-text-secondary sm:text-base">
            {description}
          </p>

          <div className="space-y-3">
            {previewRows.map((row, index) => (
              <motion.div
                key={row.width}
                className="rounded-xl border border-border-default bg-surface p-4 shadow-xs"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * index, duration: 0.3 }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "size-10 rounded-lg bg-linear-to-br to-transparent",
                      row.tone,
                    )}
                  />
                  <div className="min-w-0 flex-1 space-y-2">
                    <div
                      className={cn(
                        "h-3 rounded-full bg-linear-to-r via-surface-elevated to-surface-muted bg-size-[200%_100%] animate-shimmer",
                        row.tone,
                        row.width,
                      )}
                    />
                    <div className="h-2.5 w-1/2 rounded-full bg-linear-to-r from-surface-muted via-surface-elevated to-surface-muted bg-size-[200%_100%] animate-shimmer" />
                  </div>
                  <div className="size-8 rounded-lg bg-primary-subtle" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <span className="sr-only">{message}</span>
    </main>
  );
}

export default LoadingFallback;
