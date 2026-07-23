import { ROUTES } from "@/config/routes";
import { cn } from "@/utils/cn";
import type { LucideIcon } from "lucide-react";
import { Bell, ShieldCheck, Trash2, UserRound } from "lucide-react";
import { NavLink } from "react-router-dom";

interface SettingsNavItem {
  to: string;
  label: string;
  description: string;
  icon: LucideIcon;
  tone?: "danger";
}

const NAV_ITEMS: SettingsNavItem[] = [
  {
    to: ROUTES.SETTINGS.ACCOUNT,
    label: "Tài khoản",
    description: "Thông tin cá nhân & avatar",
    icon: UserRound,
  },
  {
    to: ROUTES.SETTINGS.SECURITY,
    label: "Bảo mật",
    description: "Mật khẩu & phiên đăng nhập",
    icon: ShieldCheck,
  },
  {
    to: ROUTES.SETTINGS.NOTIFICATIONS,
    label: "Thông báo",
    description: "Email & tuỳ chọn nhận tin",
    icon: Bell,
  },
  {
    to: ROUTES.SETTINGS.DANGER_ZONE,
    label: "Vùng nguy hiểm",
    description: "Khoá hoặc xoá tài khoản",
    icon: Trash2,
    tone: "danger",
  },
];

export function SettingsNav() {
  return (
    <nav aria-label="Điều hướng cài đặt" className="lg:sticky lg:top-6">
      {/* Mobile: pill tabs cuộn ngang */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none lg:hidden">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                "flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-sm font-medium transition-colors",
                isActive
                  ? item.tone === "danger"
                    ? "border-error/30 bg-error-subtle text-error"
                    : "border-brand-200 bg-primary-subtle text-primary-on-subtle"
                  : "border-border-default bg-surface text-text-secondary hover:bg-surface-hover",
              )
            }
          >
            <item.icon className="size-4" aria-hidden="true" />
            {item.label}
          </NavLink>
        ))}
      </div>

      {/* Desktop: sidebar dọc */}
      <ul className="hidden flex-col gap-1 lg:flex">
        {NAV_ITEMS.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "group flex items-start gap-3 rounded-lg border border-transparent px-3 py-2.5 transition-colors",
                  isActive
                    ? item.tone === "danger"
                      ? "bg-error-subtle text-error"
                      : "bg-primary-subtle text-primary-on-subtle"
                    : "text-text-secondary hover:bg-surface-hover hover:text-text-primary",
                )
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    className={cn(
                      "mt-0.5 size-4 shrink-0",
                      isActive
                        ? item.tone === "danger"
                          ? "text-error"
                          : "text-primary"
                        : "text-text-tertiary group-hover:text-text-secondary",
                    )}
                    aria-hidden="true"
                  />
                  <span className="flex flex-col">
                    <span className="text-sm font-medium leading-tight">
                      {item.label}
                    </span>
                    <span className="text-xs leading-tight text-text-tertiary">
                      {item.description}
                    </span>
                  </span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
