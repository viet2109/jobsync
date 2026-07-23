import { Avatar, Button, ButtonLink, ThemeToggle } from "@/components/ui";
import { ROUTES } from "@/config/routes";
import { ROLES, useAuth } from "@/features/auth";

import { cn } from "@/utils/cn";
import { ChevronDown, LogOut, Settings, UserRound } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getRoleLabel } from "../nav-config";

interface UserMenuProps {
  className?: string;
  align?: "left" | "right";
  compact?: boolean;
}

export function UserMenu({
  className,
  align = "right",
  compact = false,
}: UserMenuProps) {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!isAuthenticated || !user) {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <ButtonLink to={ROUTES.LOGIN} variant="ghost" size="sm">
          Đăng nhập
        </ButtonLink>
        <ButtonLink to={ROUTES.REGISTER} variant="gradient" size="sm">
          Đăng ký
        </ButtonLink>
      </div>
    );
  }

  const handleLogout = () => {
    setOpen(false);
    logout();
    navigate(ROUTES.HOME, { replace: true });
  };

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "flex items-center gap-2 rounded-xl border border-border-default/80 bg-surface/90 px-2 py-1.5 text-left shadow-xs transition-all",
          "hover:border-border-strong hover:bg-surface-hover hover:shadow-sm",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus",
          compact && "px-1.5",
        )}
      >
        {/* Trước dùng span tự vẽ gradient bg-linear-to-br from-brand-600
            to-match-500 (raw token scale) — đổi sang <Avatar> dùng chung
            (đã tách atom ở lượt trước) để cùng 1 cặp OKLCH gradient với
            ProfileHeader/AvatarUploader, thay vì mỗi nơi tự định nghĩa lại. */}
        <Avatar name={user.fullName} src={user.avatarUrl} size="sm" />
        {!compact ? (
          <span className="hidden min-w-0 sm:block">
            <span className="block truncate text-sm font-semibold text-text-primary">
              {user.fullName}
            </span>
            <span className="block truncate text-xs text-text-tertiary">
              {getRoleLabel(user.role)}
            </span>
          </span>
        ) : null}
        <ChevronDown
          className={cn(
            "size-4 shrink-0 text-text-tertiary transition-transform",
            open && "rotate-180",
          )}
        />
      </button>

      {open ? (
        <div
          id={menuId}
          role="menu"
          className={cn(
            "absolute top-full z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-border-default/80 bg-surface/95 p-1.5 shadow-xl backdrop-blur-xl",
            "animate-scale-in",
            align === "right" ? "right-0" : "left-0",
          )}
        >
          <div className="rounded-xl bg-surface-muted/60 px-3 py-3">
            <p className="truncate text-sm font-semibold text-text-primary">
              {user.fullName}
            </p>
            <p className="mt-0.5 truncate text-xs text-text-tertiary">
              {user.email}
            </p>
            <p className="mt-2 inline-flex rounded-full bg-primary-subtle px-2 py-0.5 text-[11px] font-semibold text-primary">
              {getRoleLabel(user.role)}
            </p>
          </div>

          <div className="mt-1 space-y-0.5 p-0.5">
            {user.role === ROLES.CANDIDATE ? (
              <ButtonLink
                to={ROUTES.CANDIDATE.PROFILE}
                variant="ghost"
                size="sm"
                className="w-full justify-start"
                leftIcon={<UserRound className="size-4" />}
                onClick={() => setOpen(false)}
              >
                Hồ sơ của tôi
              </ButtonLink>
            ) : null}
            {/* Không gate theo role — Cài đặt (đổi mật khẩu, thông báo,
                avatar, xoá tài khoản) dùng chung cho CANDIDATE/RECRUITER/
                ADMIN, khác với "Hồ sơ của tôi" ở trên chỉ CANDIDATE mới có. */}
            <ButtonLink
              to={ROUTES.SETTINGS.ACCOUNT}
              variant="ghost"
              size="sm"
              className="w-full justify-start"
              leftIcon={<Settings className="size-4" />}
              onClick={() => setOpen(false)}
            >
              Cài đặt
            </ButtonLink>
          </div>

          <div className="mt-1 rounded-xl bg-surface-muted/60 px-2.5 py-2.5">
            <p className="mb-2 px-0.5 text-xs font-medium text-text-tertiary">
              Giao diện
            </p>
            <ThemeToggle />
          </div>

          <div className="mt-1 space-y-0.5 p-0.5">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="w-full justify-start text-error hover:bg-error-subtle hover:text-error"
              leftIcon={<LogOut className="size-4" />}
              onClick={handleLogout}
            >
              Đăng xuất
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
