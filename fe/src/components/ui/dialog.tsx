import { cn } from "@/utils/cn";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Button } from "./button";

export type DialogSize = "md" | "lg" | "xl";

const dialogSizeClassNames: Record<DialogSize, string> = {
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
};

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  /** Classes for the dialog panel */
  className?: string;
  /** Classes for the scrollable/body region wrapping children */
  bodyClassName?: string;
  size?: DialogSize;
  showClose?: boolean;
}

export function Dialog({
  open,
  onClose,
  title,
  children,
  className,
  bodyClassName,
  size = "md",
  showClose = true,
}: DialogProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-overlay backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className={cn(
              "relative flex w-full flex-col overflow-hidden rounded-2xl border border-border-default bg-surface text-text-primary shadow-2xl",
              dialogSizeClassNames[size],
              className,
            )}
          >
            {title ? (
              <div className="flex shrink-0 items-center justify-between border-b border-border-default px-5 py-3.5">
                <h2 className="text-sm font-semibold text-text-primary sm:text-base">
                  {title}
                </h2>
                {showClose ? (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={onClose}
                    aria-label="Đóng"
                    className="size-8 text-text-tertiary hover:text-text-primary"
                    leftIcon={<X className="size-5" aria-hidden="true" />}
                  >
                    Đóng
                  </Button>
                ) : null}
              </div>
            ) : null}

            <div className={cn("min-h-0 flex-1 overflow-auto p-6", bodyClassName)}>
              {children}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
