import { ClipboardList } from "lucide-react";
import { PlaceholderPage } from "@/components/feedback/PlaceholderPage";

function CandidateApplicationsRoute() {
  return (
    <PlaceholderPage
      icon={ClipboardList}
      eyebrow="Ứng viên"
      title="Đơn ứng tuyển"
      description="Theo dõi các job bạn đã apply cùng match score tại thời điểm nộp hồ sơ."
      hints={[
        "Sắp có: danh sách đơn, trạng thái recruiter, và điểm match theo embedding.",
        "Bạn có thể quay lại trang Việc làm để tìm cơ hội phù hợp hơn.",
      ]}
    />
  );
}

export default CandidateApplicationsRoute;
