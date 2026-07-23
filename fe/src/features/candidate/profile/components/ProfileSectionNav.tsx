import { Card } from "@/components/ui";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { cn } from "@/utils/cn";
import type { MouseEvent } from "react";

export interface ProfileSection {
  id: string;
  label: string;
}

// "Cài đặt" đã bị bỏ khỏi đây — Settings (đổi mật khẩu, thông báo, xoá tài
// khoản) không phải dữ liệu ứng viên/matching, và phải dùng chung cho cả 3
// role (CANDIDATE/RECRUITER/ADMIN), nên sống ở feature account-settings với
// route riêng (xem SettingsNav), không phải 1 tab cuộn trong trang Profile.
export const PROFILE_SECTIONS: ProfileSection[] = [
  { id: "personal-info", label: "Thông tin cá nhân" },
  { id: "cv", label: "CV" },
  { id: "skills", label: "Kỹ năng" },
];

export function ProfileSectionNav() {
  const sectionIds = PROFILE_SECTIONS.map((section) => section.id);
  const activeId = useScrollSpy(sectionIds);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    // Wrapper dính ở top-0 — khớp đúng mép dưới DashboardTopbar trong hệ toạ
    // độ cuộn của <main>, nên không còn khoảng chết nào giữa topbar và nav.
    // Khoảng thở trước đây do `top-4` tạo ra (và để lộ nội dung cuộn phía
    // sau) giờ được tái tạo bằng `pt-4` NẰM BÊN TRONG khối sticky, với nền
    // `bg-background` phủ kín — cùng tông với nền trang nên không tạo vệt
    // màu lệch, và ăn khớp với `border-b` của topbar ngay phía trên nó.
    <div className="sticky top-0 z-30 bg-background pt-4 rounded-bl-xl rounded-br-xl">
      <Card
        role="navigation"
        aria-label="Điều hướng các mục trong hồ sơ"
        className={cn(
          "flex gap-1 overflow-x-auto rounded-xl border border-border-subtle p-1",
          "bg-surface/80 shadow-sm backdrop-blur-md",
        )}
      >
        {PROFILE_SECTIONS.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            onClick={(event) => handleClick(event, section.id)}
            aria-current={activeId === section.id ? "true" : undefined}
            className={cn(
              "shrink-0 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
              activeId === section.id
                ? "bg-primary-subtle text-primary-on-subtle"
                : "text-text-secondary hover:bg-surface-hover hover:text-text-primary",
            )}
          >
            {section.label}
          </a>
        ))}
      </Card>
    </div>
  );
}