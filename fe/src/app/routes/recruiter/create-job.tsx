import { PlusCircle } from "lucide-react";
import { PlaceholderPage } from "@/components/feedback/PlaceholderPage";

function RecruiterCreateJobRoute() {
  return (
    <PlaceholderPage
      icon={PlusCircle}
      eyebrow="Nhà tuyển dụng"
      title="Tạo việc làm"
      description="Đăng tin tuyển dụng để hệ thống tạo embedding job và so khớp với CV ứng viên."
      hints={[
        "Sắp có: form mô tả job, kỹ năng yêu cầu, và preview match pipeline.",
      ]}
    />
  );
}

export default RecruiterCreateJobRoute;
