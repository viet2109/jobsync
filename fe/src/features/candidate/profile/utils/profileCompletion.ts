import type { CandidateProfile } from "../types/candidate-profile.types";

interface ChecklistItemDef {
  key: string;
  label: string;
  isDone: (profile: CandidateProfile | undefined) => boolean;
}

export interface ChecklistItem {
  key: string;
  label: string;
  isDone: boolean;
}

/**
 * Danh sách các mục tính vào % hoàn thiện hồ sơ — nguồn duy nhất để
 * ProfileHeader (ring) và ProfileCompletionCard (checklist) luôn đồng bộ.
 */
const CHECKLIST_ITEMS: ChecklistItemDef[] = [
  {
    key: "fullName",
    label: "Họ tên",
    isDone: (p) => Boolean(p?.fullName?.trim()),
  },
  {
    key: "headline",
    label: "Chức danh / headline",
    isDone: (p) => Boolean(p?.headline?.trim()),
  },
  {
    key: "phone",
    label: "Số điện thoại",
    isDone: (p) => Boolean(p?.phone?.trim()),
  },
  {
    key: "bio",
    label: "Giới thiệu bản thân",
    isDone: (p) => Boolean(p?.bio?.trim()),
  },
  {
    key: "link",
    label: "Liên kết LinkedIn/GitHub/Portfolio",
    isDone: (p) => Boolean(p?.linkedinUrl || p?.githubUrl || p?.portfolioUrl),
  },
  { key: "cv", label: "Tải lên CV", isDone: (p) => Boolean(p?.cvFileUrl) },
  {
    key: "skills",
    label: "Ít nhất 3 kỹ năng",
    isDone: (p) => (p?.skills?.length ?? 0) >= 3,
  },
];

export function getProfileChecklist(
  profile: CandidateProfile | undefined,
): ChecklistItem[] {
  return CHECKLIST_ITEMS.map((item) => ({
    key: item.key,
    label: item.label,
    isDone: item.isDone(profile),
  }));
}

export function getProfileCompletionPercent(
  profile: CandidateProfile | undefined,
): number {
  const checklist = getProfileChecklist(profile);
  const doneCount = checklist.filter((item) => item.isDone).length;
  return Math.round((doneCount / checklist.length) * 100);
}

/** Lấy 1-2 chữ cái đầu để làm avatar fallback, VD "Nguyễn Hoàng Việt" -> "NV" */
export function getInitials(fullName: string | undefined): string {
  if (!fullName?.trim()) return "?";
  const parts = fullName.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}
