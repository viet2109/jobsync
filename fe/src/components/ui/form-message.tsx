import type { HTMLAttributes } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/utils/cn";

export interface FormMessageProps extends HTMLAttributes<HTMLParagraphElement> {
  variant?: "error" | "success" | "muted";
}

export function FormMessage({
  children,
  className,
  variant = "error",
  ...props
}: FormMessageProps) {
  if (!children) {
    return null;
  }

  const Icon = variant === "success" ? CheckCircle2 : AlertCircle;

  return (
    <p
      className={cn(
        "mt-1.5 flex items-start gap-1.5 text-xs leading-5",
        variant === "error" && "text-error",
        variant === "success" && "text-success",
        variant === "muted" && "text-text-tertiary",
        className,
      )}
      {...props}
    >
      {variant !== "muted" ? <Icon className="mt-0.5 size-3.5 shrink-0" /> : null}
      <span>{children}</span>
    </p>
  );
}
