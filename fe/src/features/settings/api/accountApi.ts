import { http } from "@/lib/api/axios";
import { maybeThrowRandomError, mockDelay } from "@/utils/mock";
import type { AccountProfile, NotificationPreferences } from "../types";
import {
  changeMockPassword,
  deleteMockAccount,
  getMockAccount,
  updateMockDisplayName,
  updateMockNotificationPreferences,
  uploadMockAvatar,
} from "./mock/account.mock-query";

/**
 * Cờ bật/tắt mock — đổi bằng .env, KHÔNG sửa code hooks/components.
 * .env → VITE_ENABLE_MOCK=true
 */
const USE_MOCK = import.meta.env.VITE_ENABLE_MOCK === "true";

/**
 * accountApi — public API của feature settings (account-level).
 * Chữ ký giống hệt mock / backend thật; hooks không cần biết đang chạy mode nào.
 *
 * Lưu ý: `http` đã unwrap envelope `{ success, data }` → trả thẳng `T`.
 */
export const accountApi = {
  async getMe(): Promise<AccountProfile> {
    if (USE_MOCK) {
      await mockDelay(300, 600);
      maybeThrowRandomError();
      return getMockAccount();
    }
    return http.get<AccountProfile>("/users/me");
  },

  async updateDisplayName(displayName: string): Promise<AccountProfile> {
    if (USE_MOCK) {
      await mockDelay(400, 700);
      maybeThrowRandomError();
      return updateMockDisplayName(displayName);
    }
    return http.put<AccountProfile>("/users/me", { displayName });
  },

  async uploadAvatar(
    file: File,
    onProgress?: (percent: number) => void,
  ): Promise<{ avatarUrl: string }> {
    if (USE_MOCK) {
      if (onProgress) {
        onProgress(20);
        await mockDelay(200, 300);
        onProgress(60);
        await mockDelay(200, 300);
        onProgress(100);
      }
      await mockDelay(300, 500);
      maybeThrowRandomError();
      return uploadMockAvatar(file);
    }

    const formData = new FormData();
    formData.append("file", file);

    return http.post<{ avatarUrl: string }>("/users/me/avatar", formData, {
      headers: { "Content-Type": "multipart/form-data" },
      onUploadProgress: (event) => {
        if (!onProgress || !event.total) return;
        onProgress(Math.round((event.loaded / event.total) * 100));
      },
    });
  },

  async changePassword(payload: {
    currentPassword: string;
    newPassword: string;
  }): Promise<void> {
    if (USE_MOCK) {
      await mockDelay(400, 800);
      maybeThrowRandomError();
      return changeMockPassword(payload);
    }
    // Backend: AuthService verify + hash — path REST dưới /users/me cho nhất quán FE.
    return http.put<void>("/users/me/password", payload);
  },

  async updateNotificationPreferences(
    prefs: NotificationPreferences,
  ): Promise<NotificationPreferences> {
    if (USE_MOCK) {
      await mockDelay(300, 600);
      maybeThrowRandomError();
      return updateMockNotificationPreferences(prefs);
    }
    return http.put<NotificationPreferences>(
      "/users/me/notification-preferences",
      prefs,
    );
  },

  async deleteAccount(): Promise<void> {
    if (USE_MOCK) {
      await mockDelay(500, 900);
      maybeThrowRandomError();
      return deleteMockAccount();
    }
    return http.delete<void>("/users/me");
  },
};
