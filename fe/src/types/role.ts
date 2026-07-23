/**
 * Shared domain type — dùng bởi auth, settings, layouts, guards.
 * Sống ở `types/` (shared) thay vì `features/auth` để features khác
 * không import chéo feature (Bulletproof React).
 */
export const ROLES = {
  CANDIDATE: "CANDIDATE",
  RECRUITER: "RECRUITER",
  ADMIN: "ADMIN",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];
