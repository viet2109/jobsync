import { Logo } from "@/components/ui";
import { ROUTES } from "@/config/routes";
import { getHomePath, ROLES, useAuth } from "@/features/auth";
import { cn } from "@/utils/cn";
import { useMemo } from "react";
import { Link } from "react-router-dom";
import { getPublicNav } from "../nav-config";

export function PublicFooter() {
  const year = new Date().getFullYear();
  const { isAuthenticated, user } = useAuth();

  const exploreLinks = useMemo(
    () => getPublicNav(isAuthenticated),
    [isAuthenticated],
  );

  const logoTo = isAuthenticated ? getHomePath(user?.role) : ROUTES.HOME;

  const accountLinks = isAuthenticated
    ? [
        ...(user?.role === ROLES.CANDIDATE
          ? [
              {
                id: "footer-profile",
                label: "Hồ sơ của tôi",
                to: ROUTES.CANDIDATE.PROFILE,
              },
            ]
          : []),
        ...(user?.role === ROLES.RECRUITER
          ? [
              {
                id: "footer-my-jobs",
                label: "Tin đã đăng",
                to: ROUTES.RECRUITER.MY_JOBS,
              },
            ]
          : []),
        ...(user?.role === ROLES.ADMIN
          ? [
              {
                id: "footer-admin",
                label: "Tổng quan",
                to: ROUTES.ADMIN.DASHBOARD,
              },
            ]
          : []),
      ]
    : [
        { id: "footer-login", label: "Đăng nhập", to: ROUTES.LOGIN },
        { id: "footer-register", label: "Đăng ký", to: ROUTES.REGISTER },
      ];

  return (
    <footer className="relative mt-auto border-t border-border-default/80 bg-surface/60">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
        <div>
          <Link
            to={logoTo}
            className="inline-flex items-center"
            aria-label="JobSync"
          >
            <Logo variant="horizontal" className="h-7 w-auto" />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-text-secondary">
            Nền tảng tuyển dụng AI — khớp CV và tin tuyển dụng bằng embedding
            similarity, giúp ứng viên và nhà tuyển dụng gặp nhau nhanh hơn.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:gap-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-tertiary">
              Khám phá
            </p>
            <ul className="mt-3 space-y-2">
              {exploreLinks.map((item) => (
                <li key={item.id}>
                  {item.comingSoon ? (
                    <span
                      className="inline-flex items-center gap-2 text-sm text-text-tertiary"
                      title="Tính năng sắp ra mắt"
                    >
                      {item.label}
                      <span className="rounded-full bg-surface-muted px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide">
                        Sắp có
                      </span>
                    </span>
                  ) : (
                    <Link
                      to={item.to}
                      className="text-sm text-text-secondary transition-colors hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-tertiary">
              {isAuthenticated ? "Tài khoản" : "Bắt đầu"}
            </p>
            <ul className="mt-3 space-y-2">
              {accountLinks.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.to}
                    className={cn(
                      "text-sm text-text-secondary transition-colors hover:text-primary",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border-subtle">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-text-tertiary sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {year} JobSync. Matching CV · AI recruitment.</p>
          <p className="font-medium text-text-secondary">
            Built for candidates, recruiters & admins
          </p>
        </div>
      </div>
    </footer>
  );
}
