// src/features/jobs/components/EmptyState.tsx
import { Button } from "@/components";
import { motion } from "framer-motion";
import { FileWarning, SearchX } from "lucide-react";
interface EmptyStateProps {
  variant?: "no-results" | "error";
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  variant = "no-results",
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const Icon = variant === "error" ? FileWarning : SearchX;
  const defaultTitle =
    variant === "error"
      ? "Đã có lỗi xảy ra"
      : "Không tìm thấy việc làm phù hợp";
  const defaultDescription =
    variant === "error"
      ? "Không thể tải danh sách việc làm lúc này. Vui lòng thử lại."
      : "Thử điều chỉnh bộ lọc hoặc từ khoá tìm kiếm để xem thêm kết quả.";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-default bg-surface-muted/60 px-6 py-16 text-center"
    >
      <div
        className={`mb-4 flex h-14 w-14 items-center justify-center rounded-full ${
          variant === "error"
            ? "bg-error-subtle text-error"
            : "bg-primary-subtle text-primary"
        }`}
      >
        <Icon size={26} />
      </div>
      <h3 className="text-lg font-semibold text-text-primary">
        {title ?? defaultTitle}
      </h3>
      <p className="mt-1.5 max-w-sm text-sm text-text-tertiary">
        {description ?? defaultDescription}
      </p>
      {actionLabel && onAction && (
        <Button variant="outline" size="sm" className="mt-5" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </motion.div>
  );
}
