import { Button, ButtonLink, Logo } from "@/components/ui";
import { ROUTES } from "@/config/routes";
import { cn } from "@/utils/cn";
import { ArrowLeft, Home } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

interface AuthExitNavProps {
  className?: string;
}

/**
 * Thanh thoát khỏi màn auth (login/register).
 *
 * - Có lịch sử SPA (history.idx > 0) → hiện "Quay lại" (navigate -1)
 *   + "Về trang chủ" để luôn có lối thoát ổn định.
 * - Mở trực tiếp /login|/register → chỉ "Về trang chủ" (tránh back rời site).
 * - Logo luôn link về trang chủ.
 */
function canNavigateBack(): boolean {
  if (typeof window === "undefined") return false;
  const state = window.history.state as { idx?: number } | null;
  return typeof state?.idx === "number" && state.idx > 0;
}

export function AuthExitNav({ className }: AuthExitNavProps) {
  const navigate = useNavigate();
  const showBack = canNavigateBack();

  return (
    <div
      className={cn(
        "relative z-10 mb-4 flex items-center justify-between gap-3 sm:mb-5",
        className,
      )}
    >
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        {showBack ? (
          <Button
            variant="secondary"
            onClick={() => navigate(-1)}
            leftIcon={<ArrowLeft className="size-4 shrink-0" />}
          >
            Quay lại
          </Button>
        ) : null}

        {/* <Link
          to={ROUTES.HOME}
          className={cn(
            exitControlClassName,
            // Khi đã có "Quay lại", nút home nhẹ hơn để không lấn nút chính
            showBack && "border-transparent bg-transparent shadow-none hover:border-border-default hover:bg-surface/80 hover:shadow-xs",
          )}
        >
          <Home className="size-4 shrink-0" />
          Về trang chủ
        </Link> */}

        <ButtonLink
          to={ROUTES.HOME}
          variant="ghost"
          className="hover:bg-surface dark:hover:bg-surface-hover"
          leftIcon={<Home className="size-4" />}
          // className="border-transparent bg-transparent shadow-none hover:border-border-default hover:bg-surface/80 hover:shadow-xs"
        >
          Về trang chủ
        </ButtonLink>
      </div>

      <Link
        to={ROUTES.HOME}
        className="inline-flex shrink-0 items-center rounded-xl px-1 py-1 transition-opacity hover:opacity-80"
        aria-label="JobSync — Về trang chủ"
      >
        <Logo variant="horizontal" className="h-7 w-auto max-w-32 sm:h-8" />
      </Link>
    </div>
  );
}

export default AuthExitNav;
