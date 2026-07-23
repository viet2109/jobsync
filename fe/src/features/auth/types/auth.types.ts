import type { ID, Role, Timestamp } from "@/types";

// Re-export shared role primitives from feature public surface
export { ROLES, type Role } from "@/types";

export interface User {
  id: ID;
  email: string;
  fullName: string;
  phone: string | null;
  role: Role;
  avatarUrl: string | null;
  createdAt: Timestamp;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: Exclude<Role, "ADMIN">;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
}

export interface RegisterResponse {
  email: string;
  message: string;
}

export interface RefreshTokenResponse {
  accessToken: string;
}

export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
}
