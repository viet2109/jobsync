import { authApi } from "../api/authApi";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useRef } from "react";

/**
 * Xác minh email tự động khi có token — chạy đúng 1 lần, kể cả khi React
 * StrictMode gọi effect 2 lần ở dev. Không dùng useQuery vì verify token
 * không idempotent (usedAt chỉ set được 1 lần): retry/refetch mặc định
 * của useQuery có thể vô tình gọi lại API cho cùng token đã dùng và biến
 * 1 lần verify thành công thành báo lỗi giả ở lần gọi thứ 2.
 */
export function useVerifyEmail(token: string | null) {
  const mutation = useMutation({
    mutationFn: authApi.verifyEmail,
  });

  const hasRunRef = useRef(false);

  useEffect(() => {
    if (hasRunRef.current || !token) return;
    hasRunRef.current = true;
    mutation.mutate(token);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return mutation;
}
