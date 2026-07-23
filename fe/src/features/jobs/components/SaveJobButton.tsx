// src/features/jobs/components/SaveJobButton.tsx
import { AnimatePresence, motion } from "framer-motion";
import { Bookmark } from "lucide-react";
import { useToggleSaveJob } from "../hooks/useJobDetail";

interface SaveJobButtonProps {
  jobId: string;
  saved: boolean;
  size?: "sm" | "md";
  className?: string;
}

export function SaveJobButton({
  jobId,
  saved,
  size = "md",
  className = "",
}: SaveJobButtonProps) {
  const { mutate, isPending } = useToggleSaveJob();
  const dimension = size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const iconSize = size === "sm" ? 16 : 18;

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.85 }}
      onClick={(e) => {
        // Chặn click lan ra Card cha (Card có thể nằm trong Link ở nơi khác)
        e.preventDefault();
        e.stopPropagation();
        mutate(jobId);
      }}
      disabled={isPending}
      aria-pressed={saved}
      aria-label={saved ? "Bỏ lưu tin tuyển dụng" : "Lưu tin tuyển dụng"}
      className={`flex ${dimension} items-center justify-center rounded-full border transition-colors disabled:opacity-60 ${
        saved
          ? "border-accent-muted bg-accent-subtle text-accent hover:border-accent"
          : "border-border-default bg-surface text-text-tertiary hover:border-primary-muted hover:text-primary"
      } ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={saved ? "saved" : "unsaved"}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.5, opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="flex items-center justify-center"
        >
          <Bookmark size={iconSize} fill={saved ? "currentColor" : "none"} />
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
