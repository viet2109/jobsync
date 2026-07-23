import { StatusPage } from "@/components/ui";
import { ROUTES } from "@/config/routes";
import { getHomePath, useAuth } from "@/features/auth";
import { LayoutDashboard, LockKeyhole, LogIn } from "lucide-react";

function ForbiddenRoute() {
  const { isAuthenticated, user } = useAuth();
  const homePath = isAuthenticated ? getHomePath(user?.role) : ROUTES.HOME;

  return (
    <StatusPage
      code="403"
      badge="Truy cập bị hạn chế"
      title="Bạn không có quyền vào trang này"
      description="Tài khoản hiện tại không đủ quyền để xem trang này. Nếu bạn nghĩ đây là nhầm lẫn, hãy đăng nhập lại hoặc liên hệ quản trị viên."
      tone="warning"
      icon={LockKeyhole}
      homeTo={homePath}
      homeLabel={
        isAuthenticated ? "JobSync — Workspace" : "JobSync — Trang chủ"
      }
      hints={[
        "Nếu quyền tài khoản vừa được thay đổi, hãy đăng xuất và đăng nhập lại để làm mới phiên.",
      ]}
      actions={
        isAuthenticated
          ? [
              {
                label: "Về workspace",
                to: homePath,
                variant: "gradient",
                icon: LayoutDashboard,
              },
              {
                label: "Việc làm",
                to: ROUTES.JOBS,
                variant: "secondary",
              },
            ]
          : [
              {
                label: "Đăng nhập",
                to: ROUTES.LOGIN,
                variant: "gradient",
                icon: LogIn,
              },
              {
                label: "Về trang chủ",
                to: ROUTES.HOME,
                variant: "secondary",
              },
            ]
      }
    />
  );
}

export default ForbiddenRoute;
