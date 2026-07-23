import { cn } from "@/utils/cn";
import { forwardRef, type HTMLAttributes } from "react";

export type SkeletonVariant = "pulse" | "shimmer";

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * `pulse` — opacity pulse (nhẹ, mặc định).
   * `shimmer` — gradient quét (giống LoadingFallback).
   */
  variant?: SkeletonVariant;
}

/**
 * Placeholder loading — dùng cho card, list, form… khi chờ data.
 *
 * @example
 * <Skeleton className="h-4 w-1/2" />
 * <Skeleton className="size-12 rounded-full" variant="shimmer" />
 */
export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, variant = "pulse", ...props }, ref) => {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        data-slot="skeleton"
        className={cn(
          "rounded-md bg-surface-muted",
          variant === "pulse" && "animate-pulse",
          variant === "shimmer" &&
            "bg-linear-to-r from-surface-muted via-surface-elevated to-surface-muted bg-size-[200%_100%] animate-shimmer",
          className,
        )}
        {...props}
      />
    );
  },
);

Skeleton.displayName = "Skeleton";

export interface SkeletonTextProps extends Omit<SkeletonProps, "children"> {
  /** Số dòng placeholder */
  lines?: number;
  /** Class cho từng dòng */
  lineClassName?: string;
}

/**
 * Nhiều dòng text skeleton (dòng cuối ngắn hơn cho tự nhiên).
 */
export const SkeletonText = forwardRef<HTMLDivElement, SkeletonTextProps>(
  (
    {
      className,
      lines = 3,
      lineClassName,
      variant = "pulse",
      ...props
    },
    ref,
  ) => {
    const count = Math.max(1, lines);

    return (
      <div
        ref={ref}
        aria-hidden="true"
        data-slot="skeleton-text"
        className={cn("flex w-full flex-col gap-2", className)}
        {...props}
      >
        {Array.from({ length: count }, (_, index) => {
          const isLast = index === count - 1 && count > 1;
          return (
            <Skeleton
              key={index}
              variant={variant}
              className={cn(
                "h-3 w-full",
                isLast && "w-4/5",
                lineClassName,
              )}
            />
          );
        })}
      </div>
    );
  },
);

SkeletonText.displayName = "SkeletonText";

export interface SkeletonCircleProps extends SkeletonProps {
  /** Đường kính (px class Tailwind). Mặc định `size-10`. */
  size?: string;
}

/** Avatar / icon placeholder tròn */
export const SkeletonCircle = forwardRef<HTMLDivElement, SkeletonCircleProps>(
  ({ className, size = "size-10", variant = "pulse", ...props }, ref) => {
    return (
      <Skeleton
        ref={ref}
        variant={variant}
        data-slot="skeleton-circle"
        className={cn("shrink-0 rounded-full", size, className)}
        {...props}
      />
    );
  },
);

SkeletonCircle.displayName = "SkeletonCircle";
