import { Logo } from "@/components/ui";
import { getHomePath, useAuth } from "@/features/auth";
import { cn } from "@/utils/cn";
import { Sparkles, X } from "lucide-react";
import { Link } from "react-router-dom";
import { getDashboardNav, getRoleLabel } from "../nav-config";
import { NavLinkItem } from "./NavLinkItem";

interface DashboardSidebarProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Sidebar workspace đã đăng nhập.
 * Không link về `/` (landing OnlyGuest) — logo về home theo role.
 */
export function DashboardSidebar({ open, onClose }: DashboardSidebarProps) {
  const { user } = useAuth();
  const sections = getDashboardNav(user?.role);
  const homePath = getHomePath(user?.role);

  return (
    <>
      {/* Mobile overlay */}
      <button
        type="button"
        aria-label="Đóng sidebar"
        className={cn(
          "fixed inset-0 z-40 bg-overlay/50 backdrop-blur-[2px] transition-opacity lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={onClose}
        tabIndex={open ? 0 : -1}
      />

      <aside
        className={cn(
          "fixed inset-y-0 left-0 h-screen overflow-hidden z-50 flex w-72 flex-col border-r border-border-default/80 bg-surface/95 shadow-xl backdrop-blur-xl transition-transform duration-300 ease-out lg:sticky lg:top-0 lg:z-0 lg:w-64 lg:translate-x-0 lg:shadow-none xl:w-72",
          open ? "translate-x-0" : "-translate-x-full",
        )}
        aria-label="Menu workspace"
      >
        <div className="flex h-16 items-center justify-between gap-3 border-b border-border-subtle px-4">
          <Link
            to={homePath}
            className="inline-flex min-w-0 items-center"
            aria-label="JobSync workspace"
            onClick={onClose}
          >
            <Logo variant="horizontal" className="h-7 w-auto max-w-36" />
          </Link>
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-xl text-text-tertiary transition-colors hover:bg-surface-hover hover:text-text-primary lg:hidden"
            aria-label="Đóng menu"
            onClick={onClose}
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="px-3 pt-4">
          <div className="rounded-2xl border border-border-default/70 bg-linear-to-br from-primary-subtle/80 via-surface to-accent-subtle/50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
              <Sparkles className="size-3.5" />
              Workspace
            </div>
            <p className="mt-1.5 text-sm font-semibold text-text-primary">
              {getRoleLabel(user?.role)}
            </p>
            <p className="mt-0.5 truncate text-xs text-text-tertiary">
              {user?.email ?? "—"}
            </p>
          </div>
        </div>

        <nav className="flex-1 min-h-0 space-y-6 overflow-y-auto px-3 py-5">
          {sections.map((section) => (
            <div key={section.title ?? "main"}>
              {section.title ? (
                <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-text-tertiary">
                  {section.title}
                </p>
              ) : null}
              <div className="space-y-1">
                {section.items.map((item) => (
                  <NavLinkItem key={item.id} item={item} onNavigate={onClose} />
                ))}
              </div>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
