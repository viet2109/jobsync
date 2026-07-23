import { ShieldCheck } from "lucide-react";
import { PlaceholderPage } from "@/components/feedback/PlaceholderPage";

function AdminDashboardRoute() {
  return (
    <PlaceholderPage
      icon={ShieldCheck}
      eyebrow="Quản trị viên"
      title="Bảng điều khiển hệ thống"
      description="Giám sát người dùng, tin tuyển dụng và sức khỏe pipeline AI matching của JobSync."
      hints={[
        "Sắp có: thống kê users/jobs, moderation, và cấu hình embedding.",
        "Admin không tự đăng ký — được cấp quyền bởi hệ thống.",
      ]}
    />
  );
}

export default AdminDashboardRoute;
