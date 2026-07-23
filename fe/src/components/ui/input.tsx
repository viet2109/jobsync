import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "@/utils/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  invalid?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, invalid = false, leftIcon, rightIcon, ...props }, ref) => {
    return (
      <div className="group relative">
        {leftIcon ? (
          <span className="pointer-events-none absolute left-3 top-1/2 flex size-4 -translate-y-1/2 items-center justify-center text-text-tertiary">
            {leftIcon}
          </span>
        ) : null}
        <input
          ref={ref}
          aria-invalid={invalid || undefined}
          className={cn(
            "h-11 w-full rounded-lg border border-border-default bg-surface px-3 py-2 text-sm text-text-primary shadow-xs transition-colors placeholder:text-text-tertiary focus:border-border-focus focus:outline-none focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-text-disabled",
            leftIcon && "pl-10",
            rightIcon && "pr-10",
            invalid && "border-error focus:border-error focus:ring-error/10",
            className,
          )}
          {...props}
        />
        {rightIcon ? (
          <span className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center text-text-tertiary">
            {rightIcon}
          </span>
        ) : null}
      </div>
    );
  },
);

Input.displayName = "Input";
