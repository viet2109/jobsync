import { getErrorMessage } from "@/lib/api/error";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { accountApi } from "../api/accountApi";
import type { AccountProfile, NotificationPreferences } from "../types";

export const ACCOUNT_QUERY_KEYS = {
  ME: ["account", "me"] as const,
};

export function useAccountProfile() {
  return useQuery({
    queryKey: ACCOUNT_QUERY_KEYS.ME,
    queryFn: accountApi.getMe,
  });
}

export function useChangePassword() {
  return useMutation({
    mutationFn: accountApi.changePassword,
    onSuccess: () => toast.success("Đổi mật khẩu thành công"),
    onError: (error) =>
      toast.error(
        getErrorMessage(
          error,
          "Mật khẩu hiện tại không đúng, vui lòng thử lại",
        ),
      ),
  });
}

export function useUpdateDisplayName() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (displayName: string) =>
      accountApi.updateDisplayName(displayName),
    onSuccess: (updated) => {
      queryClient.setQueryData<AccountProfile>(ACCOUNT_QUERY_KEYS.ME, updated);
      toast.success("Đã cập nhật tên hiển thị");
    },
    onError: () => toast.error("Cập nhật tên hiển thị thất bại"),
  });
}

/**
 * Custom hook thay vì raw useMutation trần — cần track upload progress (%)
 * để AvatarUploader hiển thị thanh tiến trình, giống pattern useUploadCv
 * đang dùng ở candidate-profile.
 */
export function useUploadAvatar() {
  const queryClient = useQueryClient();
  const [progress, setProgress] = useState(0);

  const mutation = useMutation({
    mutationFn: (file: File) => {
      setProgress(0);
      return accountApi.uploadAvatar(file, setProgress);
    },
    onSuccess: ({ avatarUrl }) => {
      queryClient.setQueryData<AccountProfile>(
        ACCOUNT_QUERY_KEYS.ME,
        (current) => (current ? { ...current, avatarUrl } : current),
      );
    },
    onSettled: () => setProgress(0),
  });

  return { ...mutation, progress };
}

export function useUpdateNotificationPreferences() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (prefs: NotificationPreferences) =>
      accountApi.updateNotificationPreferences(prefs),
    onSuccess: (notificationPreferences) => {
      queryClient.setQueryData<AccountProfile>(
        ACCOUNT_QUERY_KEYS.ME,
        (current) =>
          current ? { ...current, notificationPreferences } : current,
      );
      toast.success("Đã lưu tuỳ chọn thông báo");
    },
    onError: () => toast.error("Lưu tuỳ chọn thông báo thất bại"),
  });
}

export function useDeleteAccount() {
  return useMutation({
    mutationFn: accountApi.deleteAccount,
    onError: (error) =>
      toast.error(
        getErrorMessage(error, "Xoá tài khoản thất bại, vui lòng thử lại"),
      ),
  });
}
