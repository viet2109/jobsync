import { UsersRound } from "lucide-react";
import { PlaceholderPage } from "@/components/feedback/PlaceholderPage";

function AdminUsersRoute() {
  return (
    <PlaceholderPage
      icon={UsersRound}
      eyebrow="Quản trị viên"
      title="Quản lý người dùng"
      description="Xem và quản lý tài khoản Ứng viên, Nhà tuyển dụng và Admin trên JobSync."
      hints={["Sắp có: tìm kiếm user, đổi role, khóa/mở tài khoản."]}
    />
  );
}

export default AdminUsersRoute;
