import { ButtonLink, Logo } from "@/components/ui";
import { ROUTES } from "@/config/routes";
import { getHomePath, useAuth } from "@/features/auth";
import { cn } from "@/utils/cn";
import { Menu, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getPublicNav } from "../nav-config";
import { NavLinkItem } from "./NavLinkItem";
import { UserMenu } from "./UserMenu";

export function PublicHeader() {
  const { isAuthenticated, user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = useMemo(
    () => getPublicNav(isAuthenticated),
    [isAuthenticated],
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Logo: guest → landing; auth → home theo role (không về `/` OnlyGuest)
  const logoTo = isAuthenticated ? getHomePath(user?.role) : ROUTES.HOME;
  const logoLabel = isAuthenticated
    ? "JobSync — Workspace"
    : "JobSync — Trang chủ";

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-all duration-300",
        scrolled
          ? "border-border-default/80 bg-surface/85 shadow-sm backdrop-blur-xl"
          : "border-transparent bg-surface/50 backdrop-blur-md",
      )}
    >
      {/*
        min-w-0 trên container flex cha là bắt buộc: mặc định flex item có
        min-width: auto, khiến trình duyệt ưu tiên hiện đủ nội dung con hơn là
        tôn trọng max-w-7xl → đây là nguyên nhân gốc khiến toàn bộ hàng bị đẩy
        vỡ thay vì phần tử con tự xử lý overflow của riêng nó.
      */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-6">
          <Link
            to={logoTo}
            className="inline-flex shrink-0 items-center"
            aria-label={logoLabel}
          >
            <Logo variant="horizontal" className="h-7 w-auto max-w-36 sm:h-8" />
          </Link>

          {/*
            min-w-0 + overflow-x-auto: khi tổng width nav items vượt không
            gian còn lại (worst-case 5-6 item trên viewport hẹp), nav tự cuộn
            ngang bên trong chính nó thay vì ép chữ xuống dòng hoặc bóp méo
            Logo/UserMenu ở hai đầu. scrollbar-none ẩn thanh cuộn để không phá
            vỡ chiều cao 64px cố định của header.
          */}
          <nav
            className="hidden min-w-0 items-center gap-1 overflow-x-auto scrollbar-none md:flex"
            aria-label="Điều hướng chính"
          >
            {navItems.map((item) => (
              <NavLinkItem key={item.id} item={item} variant="public" />
            ))}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden md:block">
            <UserMenu />
          </div>

          <button
            type="button"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-border-default bg-surface text-text-secondary shadow-xs transition-colors hover:bg-surface-hover hover:text-text-primary md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="public-mobile-nav"
            aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
            onClick={() => setMobileOpen((value) => !value)}
          >
            {mobileOpen ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 bg-overlay/40 backdrop-blur-[2px] md:hidden"
            aria-label="Đóng menu"
            onClick={() => setMobileOpen(false)}
          />
          <div
            id="public-mobile-nav"
            className="absolute inset-x-0 top-full z-50 border-b border-border-default bg-surface px-4 py-4 shadow-lg backdrop-blur-xl md:hidden animate-slide-down"
          >
            <nav className="flex flex-col gap-1" aria-label="Menu di động">
              {navItems.map((item) => (
                <NavLinkItem
                  key={item.id}
                  item={item}
                  variant="public"
                  onNavigate={() => setMobileOpen(false)}
                />
              ))}
            </nav>

            <div className="mt-4 border-t border-border-subtle pt-4">
              {isAuthenticated ? (
                <UserMenu className="w-full" align="left" />
              ) : (
                <div className="flex flex-col gap-2">
                  <ButtonLink
                    to={ROUTES.LOGIN}
                    variant="secondary"
                    className="w-full justify-center"
                    onClick={() => setMobileOpen(false)}
                  >
                    Đăng nhập
                  </ButtonLink>
                  <ButtonLink
                    to={ROUTES.REGISTER}
                    variant="gradient"
                    className="w-full justify-center"
                    onClick={() => setMobileOpen(false)}
                  >
                    Đăng ký miễn phí
                  </ButtonLink>
                </div>
              )}
            </div>
          </div>
        </>
      ) : null}
    </header>
  );
}
