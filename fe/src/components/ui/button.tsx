import { cn } from "@/utils/cn";
import { Loader2 } from "lucide-react";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "subtle"
  | "danger"
  | "outline"
  | "gradient";

export type ButtonSize = "sm" | "md" | "lg" | "icon";

const buttonBaseClassName =
  "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-60 active:scale-[0.98]";

const buttonVariantClassNames: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-on-primary shadow-sm hover:bg-primary-hover hover:shadow-md active:bg-primary-active",
  secondary:
    "border border-border-default bg-surface text-text-primary shadow-xs hover:border-border-strong hover:bg-surface-hover hover:shadow-sm",
  ghost: "text-text-secondary hover:bg-surface-hover hover:text-text-primary",
  subtle:
    "bg-primary-subtle text-primary hover:bg-primary-muted active:bg-primary-muted",
  danger:
    "bg-error text-on-error shadow-sm hover:opacity-90 hover:shadow-md active:opacity-100",
  outline:
    "border border-border-default bg-transparent text-text-primary hover:bg-surface-hover",
  gradient:
    "bg-linear-to-r from-brand-600 to-match-600 text-white shadow-brand hover:opacity-95 hover:shadow-lg",
};

const buttonSizeClassNames: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-5 text-base",
  icon: "size-10 p-0",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      disabled,
      isLoading = false,
      leftIcon,
      rightIcon,
      size = "md",
      type = "button",
      variant = "primary",
      ...props
    },
    ref,
  ) => {
    const isDisabled = disabled || isLoading;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        className={cn(
          buttonBaseClassName,
          buttonVariantClassNames[variant],
          buttonSizeClassNames[size],
          className,
        )}
        {...props}
      >
        {isLoading ? <Loader2 className="size-4 animate-spin" /> : leftIcon}
        {size === "icon" ? (
          <span className="sr-only">{children}</span>
        ) : (
          children
        )}
        {!isLoading ? rightIcon : null}
      </button>
    );
  },
);

Button.displayName = "Button";

export interface ButtonLinkProps extends LinkProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export function ButtonLink({
  children,
  className,
  disabled = false,
  leftIcon,
  onClick,
  rightIcon,
  size = "md",
  variant = "primary",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      aria-disabled={disabled}
      className={cn(
        buttonBaseClassName,
        buttonVariantClassNames[variant],
        buttonSizeClassNames[size],
        disabled && "pointer-events-none opacity-60",
        className,
      )}
      onClick={(event) => {
        if (disabled) {
          event.preventDefault();
          return;
        }

        onClick?.(event);
      }}
      tabIndex={disabled ? -1 : props.tabIndex}
      {...props}
    >
      {leftIcon}
      {size === "icon" ? <span className="sr-only">{children}</span> : children}
      {rightIcon}
    </Link>
  );
}
