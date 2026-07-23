import { StatusPage } from "@/components/ui";
import { ROUTES } from "@/config/routes";
import { getHomePath, useAuth } from "@/features/auth";
import { Home, Search } from "lucide-react";

function NotFoundRoute() {
  const { isAuthenticated, user } = useAuth();
  const homePath = isAuthenticated ? getHomePath(user?.role) : ROUTES.HOME;

  return (
    <StatusPage
      code="404"
      badge="Không tìm thấy trang"
      title="Trang này không tồn tại"
      description="Đường dẫn bạn mở không có trên JobSync, hoặc đã bị thay đổi. Kiểm tra lại URL hoặc quay về trang phù hợp."
      tone="brand"
      icon={Search}
      homeTo={homePath}
      homeLabel={
        isAuthenticated ? "JobSync — Workspace" : "JobSync — Trang chủ"
      }
      hints={[
        "Nếu bạn theo một liên kết cũ (job đã đóng, hồ sơ đã xoá), liên kết đó có thể không còn hiệu lực.",
      ]}
      visualEyebrow="JobSync · AI recruitment"
      actions={[
        {
          label: isAuthenticated ? "Về workspace" : "Về trang chủ",
          to: homePath,
          variant: "gradient",
          icon: Home,
        },
        {
          label: "Việc làm",
          to: ROUTES.JOBS,
          variant: "secondary",
        },
      ]}
    />
  );
}

export default NotFoundRoute;
