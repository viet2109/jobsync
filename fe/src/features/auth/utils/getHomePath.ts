import { ROUTES } from "@/config/routes";
import { ROLES, type Role } from "../types/auth.types";

/**
 * Destination mặc định sau khi đăng nhập / khi bấm logo (đã auth).
 * - Candidate → danh sách việc (match)
 * - Recruiter → dashboard tuyển dụng
 * - Admin → bảng điều khiển hệ thống
 */
export function getHomePath(role?: Role | null): string {
  switch (role) {
    case ROLES.RECRUITER:
      return ROUTES.RECRUITER.DASHBOARD;
    case ROLES.ADMIN:
      return ROUTES.ADMIN.DASHBOARD;
    case ROLES.CANDIDATE:
    default:
      return ROUTES.JOBS;
  }
}

/**
 * Path chỉ dành cho guest — không redirect "from" về các path này sau login.
 * Lưu ý: HOME (`/`) chỉ so khớp exact, không dùng startsWith (mọi path đều bắt đầu bằng `/`).
 */
const GUEST_ONLY_PREFIXES = [
  ROUTES.LOGIN,
  ROUTES.REGISTER,
  ROUTES.VERIFY_EMAIL_PENDING,
  ROUTES.VERIFY_EMAIL_CONFIRM,
  ROUTES.FORGOT_PASSWORD,
  ROUTES.RESET_PASSWORD,
] as const;

export function isGuestOnlyPath(pathname: string): boolean {
  if (pathname === ROUTES.HOME) return true;

  return GUEST_ONLY_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}
