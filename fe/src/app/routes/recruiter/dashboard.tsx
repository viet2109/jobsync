import { LayoutDashboard } from "lucide-react";
import { PlaceholderPage } from "@/components/feedback/PlaceholderPage";

function RecruiterDashboardRoute() {
  return (
    <PlaceholderPage
      icon={LayoutDashboard}
      eyebrow="Nhà tuyển dụng"
      title="Dashboard tuyển dụng"
      description="Tổng quan tin đang mở, lượt apply và ứng viên có match score cao nhất."
      hints={[
        "Sắp có: pipeline theo job, top match candidates, và thống kê nhanh.",
        "Applicants sẽ được sắp xếp theo embedding similarity để ưu tiên phỏng vấn.",
      ]}
    />
  );
}

export default RecruiterDashboardRoute;
