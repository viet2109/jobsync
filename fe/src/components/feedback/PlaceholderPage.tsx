import { Badge } from "@/components/ui";
import { cn } from "@/utils/cn";
import type { LucideIcon } from "lucide-react";
import { Construction, Sparkles } from "lucide-react";

export interface PlaceholderPageProps {
  title: string;
  description: string;
  eyebrow?: string;
  icon?: LucideIcon;
  hints?: readonly string[];
  className?: string;
}

/**
 * Skeleton màn hình feature — dùng cho P0 khi route đã mount nhưng
 * chưa có business UI đầy đủ. Tối ưu trong PublicLayout & DashboardLayout.
 */
export function PlaceholderPage({
  title,
  description,
  eyebrow = "Đang phát triển",
  icon: Icon = Construction,
  hints = [],
  className,
}: PlaceholderPageProps) {
  return (
    <section
      className={cn(
        "relative w-full overflow-hidden rounded-3xl border border-border-default/80 bg-surface/90 shadow-sm",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-linear-to-b from-primary-subtle/50 to-transparent"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand-400/40 to-transparent" />

      <div className="relative p-6 sm:p-8">
        <Badge variant="primary" className="rounded-lg">
          <Sparkles className="size-3.5" />
          {eyebrow}
        </Badge>

        <div className="mt-6 flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-brand-600 to-match-500 text-white shadow-brand">
            <Icon className="size-6" />
          </span>
          <div className="min-w-0">
            <h1 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
              {title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary sm:text-base">
              {description}
            </p>
          </div>
        </div>

        {hints.length > 0 ? (
          <ul className="mt-6 grid gap-2.5 sm:grid-cols-1">
            {hints.map((hint) => (
              <li
                key={hint}
                className="flex items-start gap-3 rounded-xl border border-border-default/70 bg-surface-muted/50 px-4 py-3 text-sm leading-6 text-text-secondary"
              >
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-linear-to-r from-brand-500 to-match-500" />
                <span>{hint}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {["Dữ liệu", "AI match", "Theo dõi"].map((label, index) => (
            <div
              key={label}
              className="rounded-2xl border border-dashed border-border-default/80 bg-surface-muted/30 px-4 py-5 text-center"
            >
              <div className="mx-auto h-2 w-16 rounded-full bg-border-default/80" />
              <p className="mt-3 text-xs font-medium text-text-tertiary">
                {label}
              </p>
              <p className="mt-1 text-[11px] text-text-disabled">
                Module {index + 1} · sắp ra mắt
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PlaceholderPage;
