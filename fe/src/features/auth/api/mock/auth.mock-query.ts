import { MockApiError } from "@/utils/mock";
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  RegisterResponse,
  ResetPasswordRequest,
  User,
} from "../../types/auth.types";
import {
  findMockUserByEmail,
  mockResetTokens,
  mockUsers,
  mockVerifyTokens,
  toPublicUser,
  type MockUser,
} from "./auth.seed";

export async function loginMock(req: LoginRequest): Promise<AuthResponse> {
  const user = findMockUserByEmail(req.email);

  if (!user) {
    throw new MockApiError(
      "UNAUTHORIZED",
      "Email hoặc mật khẩu không chính xác.",
    );
  }

  if (!user.emailVerified) {
    throw new MockApiError(
      "EMAIL_NOT_VERIFIED",
      "Email chưa được xác thực. Vui lòng kiểm tra hộp thư.",
    );
  }

  return {
    user: toPublicUser(user),
    accessToken: `mock-jwt-token-for-${user.id}`,
  };
}

export async function registerMock(
  req: RegisterRequest,
): Promise<RegisterResponse> {
  const emailExists = findMockUserByEmail(req.email);
  if (emailExists) {
    throw new MockApiError(
      "BAD_REQUEST",
      "Email này đã được sử dụng trên hệ thống.",
    );
  }

  const fullName = `${req.firstName.trim()} ${req.lastName.trim()}`.trim();
  const newUser: MockUser = {
    id: String(Date.now()),
    email: req.email.trim().toLowerCase(),
    fullName,
    phone: null,
    role: req.role,
    avatarUrl: null,
    createdAt: new Date().toISOString(),
    password: req.password,
    emailVerified: false,
  };

  mockUsers.push(newUser);

  // Token xác thực email giả lập — dùng email làm key, token = "verify-{id}"
  const verifyToken = `verify-${newUser.id}`;
  mockVerifyTokens.set(verifyToken, newUser.id);

  return {
    email: newUser.email,
    message:
      "Đăng ký thành công! Vui lòng kiểm tra email để xác thực tài khoản.",
  };
}

/**
 * Always succeed (kể cả email không tồn tại) — giống backend thật
 * để tránh email enumeration.
 */
export async function forgotPasswordMock(email: string): Promise<void> {
  const user = findMockUserByEmail(email);
  if (user) {
    const token = `reset-${user.id}-${Date.now()}`;
    mockResetTokens.set(token, user.id);
    // Dev: log token ra console để test reset flow
    if (import.meta.env.DEV) {
      console.info(
        `[mock] Reset password token for ${user.email}: ${token}`,
      );
    }
  }
}

export async function resetPasswordMock(
  payload: ResetPasswordRequest,
): Promise<void> {
  const userId = mockResetTokens.get(payload.token);
  if (!userId) {
    throw new MockApiError(
      "INVALID_TOKEN",
      "Link đặt lại mật khẩu không hợp lệ hoặc đã hết hạn.",
    );
  }

  const user = mockUsers.find((u) => u.id === userId);
  if (!user) {
    throw new MockApiError(
      "INVALID_TOKEN",
      "Link đặt lại mật khẩu không hợp lệ hoặc đã hết hạn.",
    );
  }

  user.password = payload.newPassword;
  mockResetTokens.delete(payload.token);
}

export async function resendVerificationEmailMock(
  email: string,
): Promise<void> {
  const user = findMockUserByEmail(email);
  if (!user) {
    // Không leak thông tin email — silent success
    return;
  }

  if (user.emailVerified) {
    throw new MockApiError(
      "ALREADY_VERIFIED",
      "Email này đã được xác thực rồi.",
    );
  }

  const verifyToken = `verify-${user.id}`;
  mockVerifyTokens.set(verifyToken, user.id);

  if (import.meta.env.DEV) {
    console.info(
      `[mock] Verification token for ${user.email}: ${verifyToken}`,
    );
  }
}

export async function verifyEmailMock(token: string): Promise<void> {
  const userId = mockVerifyTokens.get(token);
  if (!userId) {
    throw new MockApiError(
      "INVALID_TOKEN",
      "Link xác thực không hợp lệ hoặc đã hết hạn.",
    );
  }

  const user = mockUsers.find((u) => u.id === userId);
  if (!user) {
    throw new MockApiError(
      "INVALID_TOKEN",
      "Link xác thực không hợp lệ hoặc đã hết hạn.",
    );
  }

  if (user.emailVerified) {
    // Idempotent — đã verify rồi thì coi như success
    mockVerifyTokens.delete(token);
    return;
  }

  user.emailVerified = true;
  mockVerifyTokens.delete(token);
}

export async function logoutMock(): Promise<void> {
  // Mock: không có server session — no-op
}

/** Helper: lấy public user theo id (nếu cần sync). */
export function getMockPublicUserById(id: string): User | undefined {
  const user = mockUsers.find((u) => u.id === id);
  return user ? toPublicUser(user) : undefined;
}
