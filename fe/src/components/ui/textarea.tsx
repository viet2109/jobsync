import { cn } from "@/utils/cn";
import { forwardRef, type TextareaHTMLAttributes } from "react";

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, invalid = false, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        aria-invalid={invalid || undefined}
        className={cn(
          "min-h-24 w-full rounded-lg border border-border-default bg-surface px-3 py-2 text-sm text-text-primary shadow-xs transition-colors placeholder:text-text-tertiary focus:border-border-focus focus:outline-none focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-text-disabled",
          invalid && "border-error focus:border-error focus:ring-error/10",
          className,
        )}
        {...props}
      />
    );
  },
);

Textarea.displayName = "Textarea";
