/**
 * Route map toàn product JobSync.
 *
 * - Path đã mount trong router: dùng được ngay.
 * - Path còn lại: đã chốt IA/nav — triển khai feature sau, nav đánh dấu `comingSoon`.
 */
export const ROUTES = {
  // ── Public / marketing ──────────────────────────────────────────
  HOME: "/",
  ABOUT: "/about",
  HOW_IT_WORKS: "/how-it-works",
  PRICING: "/pricing",

  // ── Auth ────────────────────────────────────────────────────────
  LOGIN: "/login",
  REGISTER: "/register",
  VERIFY_EMAIL_PENDING: "/verify-email/pending",
  VERIFY_EMAIL_CONFIRM: "/verify-email/confirm",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",

  // ── Jobs (public browse + detail) ───────────────────────────────
  JOBS: "/jobs",
  JOB_DETAIL_WILDCARD: "/jobs/:idOrSlug",
  JOB_DETAIL: (id: string) => `/jobs/${id}` as const,

  // ── Candidate workspace ─────────────────────────────────────────
  CANDIDATE: {
    /** Top matches / feed gợi ý theo embedding */
    MATCHES: "/candidate/matches",
    /** Browse list (alias UX — vẫn dùng ROUTES.JOBS cho list công khai) */
    PROFILE: "/candidate/profile",
    APPLICATIONS: "/candidate/applications",
    APPLICATION_DETAIL_WILDCARD: "/candidate/applications/:id",
    APPLICATION_DETAIL: (id: string) =>
      `/candidate/applications/${id}` as const,
    SAVED_JOBS: "/candidate/saved",
    SETTINGS: "/candidate/settings",
  },

  // ── Recruiter workspace ─────────────────────────────────────────
  RECRUITER: {
    DASHBOARD: "/recruiter/dashboard",
    MY_JOBS: "/recruiter/jobs",
    CREATE_JOB: "/recruiter/jobs/new",
    JOB_EDIT: (id: string) => `/recruiter/jobs/${id}/edit` as const,
    JOB_APPLICANTS: (id: string) => `/recruiter/jobs/${id}/applicants` as const,
    /** Talent pool / tìm ứng viên */
    CANDIDATES: "/recruiter/candidates",
    COMPANY: "/recruiter/company",
    SETTINGS: "/recruiter/settings",
  },

  // ── Admin workspace ─────────────────────────────────────────────
  ADMIN: {
    DASHBOARD: "/admin",
    USERS: "/admin/users",
    JOBS: "/admin/jobs",
    MODERATION: "/admin/moderation",
    REPORTS: "/admin/reports",
    SETTINGS: "/admin/settings",
  },

  SETTINGS: {
    ROOT: "/settings",
    ACCOUNT: "/settings/account",
    SECURITY: "/settings/security",
    NOTIFICATIONS: "/settings/notifications",
    DANGER_ZONE: "/settings/danger-zone",
  },

  // ── Shared account (mọi role đã login) ──────────────────────────
  NOTIFICATIONS: "/notifications",
  ACCOUNT_SETTINGS: "/settings",

  NOT_FOUND: "/404",
  FORBIDDEN: "/403",
} as const;
