import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  Home,
  RefreshCcw,
  RotateCcw,
  ShieldAlert,
  Terminal,
} from "lucide-react";

export interface ErrorFallbackProps {
  componentStack?: string;
  error?: Error | null;
  resetErrorBoundary?: () => void;
}

export function ErrorFallback({
  componentStack,
  error,
  resetErrorBoundary,
}: ErrorFallbackProps) {
  const errorName = error?.name ?? "ApplicationError";
  const errorMessage =
    error?.message ?? "Ứng dụng gặp sự cố không xác định trong quá trình xử lý.";
  const canShowDetails = import.meta.env.DEV && Boolean(error || componentStack);

  const reloadPage = (): void => {
    window.location.reload();
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10 text-text-secondary">
      <div
        className="absolute inset-0 opacity-[0.018] dark:opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle, currentColor 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          color: "var(--color-text-primary)",
        }}
        aria-hidden="true"
      />

      <div
        className="absolute inset-x-0 top-0 h-56 bg-linear-to-b from-error-subtle/90 to-transparent dark:from-error-subtle/35"
        aria-hidden="true"
      />

      <motion.section
        className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-border-default bg-surface/95 shadow-2xl backdrop-blur-xl"
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="grid lg:grid-cols-[1fr_360px]">
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-error/20 bg-error-subtle px-3 py-1.5 text-sm font-medium text-error">
              <ShieldAlert className="size-4" />
              Lỗi hệ thống
            </div>

            <div className="mb-8 flex items-start gap-5">
              <div className="relative flex size-16 shrink-0 items-center justify-center rounded-2xl bg-error text-on-error shadow-lg">
                <AlertTriangle className="size-8" />
                <motion.span
                  className="absolute inset-0 rounded-2xl border border-error/35"
                  animate={{ opacity: [0.5, 0], scale: [1, 1.35] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                  aria-hidden="true"
                />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-tertiary">
                  JobSync cần xử lý lại
                </p>
                <h1 className="mt-2 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
                  Ứng dụng đang gặp sự cố
                </h1>
              </div>
            </div>

            <p className="max-w-2xl text-base leading-7 text-text-secondary">
              Một thành phần vừa phát sinh lỗi và đã được tạm dừng để tránh ảnh
              hưởng đến phiên làm việc hiện tại. Bạn có thể thử lại, tải lại
              trang hoặc quay về trang chủ.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {resetErrorBoundary ? (
                <button
                  type="button"
                  onClick={resetErrorBoundary}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-linear-to-r from-brand-600 to-match-600 px-5 py-3 font-medium text-white shadow-brand transition-all hover:opacity-95 active:scale-[0.98]"
                >
                  <RotateCcw className="size-4" />
                  Thử lại
                </button>
              ) : null}

              <button
                type="button"
                onClick={reloadPage}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border-default bg-surface px-5 py-3 font-medium text-text-primary transition-all hover:border-border-strong hover:bg-surface-hover active:scale-[0.98]"
              >
                <RefreshCcw className="size-4" />
                Tải lại trang
              </button>

              <a
                href="/"
                className="inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 font-medium text-text-secondary transition-all hover:bg-surface-hover hover:text-text-primary active:scale-[0.98]"
              >
                <Home className="size-4" />
                Về trang chủ
              </a>
            </div>

            {canShowDetails ? (
              <details className="group mt-8 rounded-xl border border-border-default bg-surface-muted p-4 text-left">
                <summary className="flex items-center justify-between gap-3 text-sm font-semibold text-text-primary">
                  <span className="inline-flex items-center gap-2">
                    <Terminal className="size-4 text-error" />
                    Chi tiết kỹ thuật
                  </span>
                  <ArrowRight className="size-4 text-text-tertiary transition-transform group-open:rotate-90" />
                </summary>

                <div className="mt-4 space-y-3">
                  <div className="rounded-lg border border-border-default bg-surface p-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-text-tertiary">
                      {errorName}
                    </p>
                    <p className="mt-1 wrap-break-word font-mono text-sm text-text-primary">
                      {errorMessage}
                    </p>
                  </div>

                  {componentStack ? (
                    <pre className="max-h-56 whitespace-pre-wrap rounded-lg text-xs">
                      {componentStack}
                    </pre>
                  ) : null}
                </div>
              </details>
            ) : null}
          </div>

          <aside className="border-t border-border-default bg-surface-muted p-6 lg:border-l lg:border-t-0 lg:p-8">
            <div className="flex h-full flex-col justify-between gap-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-tertiary">
                  Trạng thái
                </p>
                <div className="mt-5 space-y-4">
                  <StatusItem label="Giao diện đã được bảo vệ" value="Active" />
                  <StatusItem label="Phiên hiện tại" value="Tạm dừng" />
                  <StatusItem label="Hướng xử lý" value="Thử lại / tải lại" />
                </div>
              </div>

              <div className="rounded-xl border border-border-default bg-surface p-4">
                <p className="text-sm font-semibold text-text-primary">
                  Mã lỗi
                </p>
                <p className="mt-2 break-all font-mono text-xs text-text-tertiary">
                  {errorName}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </motion.section>
    </main>
  );
}

interface StatusItemProps {
  label: string;
  value: string;
}

function StatusItem({ label, value }: StatusItemProps) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border-default pb-4 last:border-b-0 last:pb-0">
      <span className="text-sm text-text-secondary">{label}</span>
      <span className="rounded-full bg-primary-subtle px-2.5 py-1 text-xs font-semibold text-primary">
        {value}
      </span>
    </div>
  );
}

export default ErrorFallback;
