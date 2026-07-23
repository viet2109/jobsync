import { cn } from "@/utils/cn";
import { NavLink } from "react-router-dom";
import type { NavItem } from "../nav-config";

interface NavLinkItemProps {
  item: NavItem;
  onNavigate?: () => void;
  variant?: "sidebar" | "public";
}

function ComingSoonBadge({ compact }: { compact?: boolean }) {
  return (
    <span
      className={cn(
        "shrink-0 whitespace-nowrap rounded-full bg-surface-muted px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-text-tertiary",
        compact && "px-1",
      )}
    >
      Sắp có
    </span>
  );
}

/**
 * Nav item. `comingSoon` → không điều hướng, chỉ hiện badge roadmap.
 *
 * whitespace-nowrap trên label là bắt buộc ở cả hai variant: khi header
 * (public) hoặc sidebar co hẹp lại, flexbox mặc định sẽ wrap text xuống dòng
 * thay vì tôn trọng chiều cao cố định của item — đây là nguyên nhân chính
 * gây layout nhảy dòng trên màn hình có nhiều nav item.
 */
export function NavLinkItem({
  item,
  onNavigate,
  variant = "sidebar",
}: NavLinkItemProps) {
  const Icon = item.icon;

  if (item.comingSoon) {
    if (variant === "public") {
      return (
        <span
          title="Tính năng sắp ra mắt"
          className="inline-flex shrink-0 cursor-not-allowed items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium text-text-tertiary opacity-70"
        >
          <Icon className="size-4 shrink-0 opacity-70" />
          <span>{item.label}</span>
          <ComingSoonBadge compact />
        </span>
      );
    }

    return (
      <span
        title="Tính năng sắp ra mắt"
        className="group relative flex cursor-not-allowed items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-text-tertiary opacity-75"
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-surface-muted text-text-tertiary">
          <Icon className="size-4" />
        </span>
        <span className="min-w-0 flex-1 truncate">{item.label}</span>
        <ComingSoonBadge />
      </span>
    );
  }

  if (variant === "public") {
    return (
      <NavLink
        to={item.to}
        end={item.end}
        onClick={onNavigate}
        className={({ isActive }) =>
          cn(
            "inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium transition-colors",
            isActive
              ? "bg-primary-subtle text-primary"
              : "text-text-secondary hover:bg-surface-hover hover:text-text-primary",
          )
        }
      >
        <Icon className="size-4 shrink-0 opacity-80" />
        {item.label}
      </NavLink>
    );
  }

  return (
    <NavLink
      to={item.to}
      end={item.end}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
          isActive
            ? "bg-primary-subtle text-primary shadow-xs"
            : "text-text-secondary hover:bg-surface-hover hover:text-text-primary",
        )
      }
    >
      {({ isActive }) => (
        <>
          {isActive ? (
            <span
              className="absolute inset-y-2 left-0 w-1 rounded-full bg-linear-to-b from-brand-500 to-match-500"
              aria-hidden="true"
            />
          ) : null}
          <span
            className={cn(
              "flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors",
              isActive
                ? "bg-primary/10 text-primary"
                : "bg-surface-muted text-text-tertiary group-hover:bg-surface group-hover:text-text-secondary",
            )}
          >
            <Icon className="size-4" />
          </span>
          <span className="truncate">{item.label}</span>
        </>
      )}
    </NavLink>
  );
}
