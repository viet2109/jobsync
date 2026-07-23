import { ButtonLink } from "@/components/ui";
import { ROUTES } from "@/config/routes";
import { ROLES, useAuth } from "@/features/auth";
import { BriefcaseBusiness, Menu, PlusCircle } from "lucide-react";
import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import { getDashboardNav, getRoleLabel } from "../nav-config";
import { UserMenu } from "./UserMenu";

interface DashboardTopbarProps {
  onMenuClick: () => void;
}

function findActiveLabel(
  pathname: string,
  role?: Parameters<typeof getDashboardNav>[0],
): string {
  const sections = getDashboardNav(role);
  const items = sections.flatMap((s) => s.items);

  // Match longest path first so /recruiter/jobs/new beats /recruiter/jobs
  const sorted = [...items].sort((a, b) => b.to.length - a.to.length);
  const match = sorted.find((item) => {
    if (item.end) return pathname === item.to;
    return pathname === item.to || pathname.startsWith(`${item.to}/`);
  });

  return match?.label ?? "Workspace";
}

export function DashboardTopbar({ onMenuClick }: DashboardTopbarProps) {
  const { user } = useAuth();
  const { pathname } = useLocation();

  const pageTitle = useMemo(
    () => findActiveLabel(pathname, user?.role),
    [pathname, user?.role],
  );

  const showCreateJob = user?.role === ROLES.RECRUITER;

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b border-border-default/80 bg-surface/80 px-4 backdrop-blur-xl sm:px-6">
      <button
        type="button"
        className="inline-flex size-10 items-center justify-center rounded-xl border border-border-default bg-surface text-text-secondary shadow-xs transition-colors hover:bg-surface-hover hover:text-text-primary lg:hidden"
        aria-label="Mở menu"
        onClick={onMenuClick}
      >
        <Menu className="size-5" />
      </button>

      <div className="min-w-0 flex-1">
        <p className="truncate text-[11px] font-semibold uppercase tracking-[0.14em] text-text-tertiary">
          {getRoleLabel(user?.role)} · JobSync
        </p>
        <h1 className="truncate text-base font-semibold tracking-tight text-text-primary sm:text-lg">
          {pageTitle}
        </h1>
      </div>

      <div className="flex items-center gap-2">
        <ButtonLink
          to={ROUTES.JOBS}
          variant="ghost"
          size="sm"
          className="hidden md:inline-flex"
          leftIcon={<BriefcaseBusiness className="size-4" />}
        >
          Việc làm
        </ButtonLink>
        {showCreateJob ? (
          <ButtonLink
            to={ROUTES.RECRUITER.CREATE_JOB}
            variant="gradient"
            size="sm"
            className="hidden sm:inline-flex"
            leftIcon={<PlusCircle className="size-4" />}
          >
            Tạo tin
          </ButtonLink>
        ) : null}
        <UserMenu compact />
      </div>
    </header>
  );
}
