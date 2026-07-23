import { forwardRef, type SelectHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  invalid?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, invalid = false, ...props }, ref) => {
    return (
      <select
        ref={ref}
        aria-invalid={invalid || undefined}
        className={cn(
          "h-11 w-full rounded-lg border border-border-default bg-surface px-3 py-2 pr-10 text-sm text-text-primary shadow-xs transition-colors focus:border-border-focus focus:outline-none focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-text-disabled",
          invalid && "border-error focus:border-error focus:ring-error/10",
          className,
        )}
        {...props}
      />
    );
  },
);

Select.displayName = "Select";
