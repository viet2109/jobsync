import { FileText } from "lucide-react";
import { PlaceholderPage } from "@/components/feedback/PlaceholderPage";

function RecruiterMyJobsRoute() {
  return (
    <PlaceholderPage
      icon={FileText}
      eyebrow="Nhà tuyển dụng"
      title="Tin đã đăng"
      description="Quản lý tin tuyển dụng, trạng thái mở/đóng và số ứng viên theo từng job."
      hints={[
        "Sắp có: danh sách tin, chỉnh sửa, và vào trang applicants xếp theo match score.",
      ]}
    />
  );
}

export default RecruiterMyJobsRoute;
