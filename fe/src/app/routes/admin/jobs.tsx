import { BriefcaseBusiness } from "lucide-react";
import { PlaceholderPage } from "@/components/feedback/PlaceholderPage";

function AdminJobsRoute() {
  return (
    <PlaceholderPage
      icon={BriefcaseBusiness}
      eyebrow="Quản trị viên"
      title="Kiểm duyệt tin tuyển dụng"
      description="Theo dõi và điều hành tin đăng trên nền tảng — đảm bảo chất lượng trước khi matching."
      hints={["Sắp có: duyệt/ẩn tin, gắn cờ spam, và audit trail."]}
    />
  );
}

export default AdminJobsRoute;
