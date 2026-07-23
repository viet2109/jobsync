import type { Role } from "@/types";

export interface NotificationPreferences {
  emailOnNewMatch: boolean;
  emailOnApplicationUpdate: boolean;
  emailMarketing: boolean;
}

/**
 * Dữ liệu cấp TÀI KHOẢN — áp dụng cho cả 3 role, không liên quan tới
 * match score / dữ liệu ứng viên (đó là CandidateProfile, sống ở feature
 * candidate/profile). Map với response của GET /users/me.
 *
 * `Role` lấy từ shared `types/` — không import chéo `@/features/auth`.
 */
export interface AccountProfile {
  id: string;
  email: string;
  role: Role;
  displayName: string | null;
  avatarUrl: string | null;
  notificationPreferences: NotificationPreferences;
}
