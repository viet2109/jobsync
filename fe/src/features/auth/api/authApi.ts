// src/features/auth/api/authApi.ts
import { http } from "@/lib/api/axios";
import { maybeThrowRandomError, mockDelay } from "@/utils/mock";
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  RegisterResponse,
  ResetPasswordRequest,
} from "../types/auth.types";
import {
  forgotPasswordMock,
  loginMock,
  logoutMock,
  registerMock,
  resendVerificationEmailMock,
  resetPasswordMock,
  verifyEmailMock,
} from "./mock/auth.mock-query";

/**
 * Cờ bật/tắt mock — đổi bằng .env, KHÔNG sửa code hooks/components.
 * Pattern giống candidateProfileApi / jobsApi.
 */
const USE_MOCK = import.meta.env.VITE_ENABLE_MOCK === "true";

export const authApi = {
  async login(payload: LoginRequest): Promise<AuthResponse> {
    if (USE_MOCK) {
      await mockDelay(400, 900);
      maybeThrowRandomError();      
      return loginMock(payload);
    }
    return http.post<AuthResponse>("/auth/login", payload);
  },

  async register(payload: RegisterRequest): Promise<RegisterResponse> {
    if (USE_MOCK) {
      await mockDelay(500, 1000);
      maybeThrowRandomError();
      return registerMock(payload);
    }
    return http.post<RegisterResponse>("/auth/register", payload);
  },

  async forgotPassword(email: string): Promise<void> {
    if (USE_MOCK) {
      await mockDelay(300, 600);
      maybeThrowRandomError();
      return forgotPasswordMock(email);
    }
    return http.post<void>("/auth/forgot-password", { email });
  },

  async resetPassword(payload: ResetPasswordRequest): Promise<void> {
    if (USE_MOCK) {
      await mockDelay(500, 800);
      maybeThrowRandomError();
      return resetPasswordMock(payload);
    }
    return http.post<void>("/auth/reset-password", payload);
  },

  async resendVerificationEmail(email: string): Promise<void> {
    if (USE_MOCK) {
      await mockDelay(300, 600);
      maybeThrowRandomError();
      return resendVerificationEmailMock(email);
    }
    return http.post<void>("/auth/resend-verification-email", { email });
  },

  async verifyEmail(token: string): Promise<void> {
    if (USE_MOCK) {
      await mockDelay(400, 700);
      maybeThrowRandomError();
      return verifyEmailMock(token);
    }
    return http.post<void>("/auth/verify-email", { token });
  },

  async logout(): Promise<void> {
    if (USE_MOCK) {
      await mockDelay(200, 400);
      return logoutMock();
    }
    return http.post<void>("/auth/logout");
  },
};
