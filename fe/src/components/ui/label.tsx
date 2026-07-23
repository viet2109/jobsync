import { forwardRef, type LabelHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  ({ children, className, required = false, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={cn("block text-sm font-medium text-text-primary", className)}
        {...props}
      >
        {children}
        {required ? <span className="ml-1 text-error">*</span> : null}
      </label>
    );
  },
);

Label.displayName = "Label";
