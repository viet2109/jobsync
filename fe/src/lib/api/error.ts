import { MockApiError } from "@/utils/mock";
import { isAxiosError } from "axios";

/**
 * Gộp MockApiError (mock) + AxiosError (backend) + Error thường
 * về 1 message hiển thị được — hook/component không cần phân nhánh nguồn.
 */
export function getErrorMessage(
  error: unknown,
  fallback = "Đã có lỗi xảy ra, vui lòng thử lại.",
): string {
  if (error instanceof MockApiError) return error.message;

  if (isAxiosError(error)) {
    const apiMessage =
      error.response?.data?.error?.message ?? error.response?.data?.message;
    if (typeof apiMessage === "string" && apiMessage.trim()) return apiMessage;
    if (error.code === "ERR_NETWORK") {
      return "Không thể kết nối máy chủ. Vui lòng kiểm tra mạng.";
    }
    return fallback;
  }

  if (isResponseError(error)) {
    return (
      error.response?.data?.error?.message ??
      error.response?.data?.message ??
      fallback
    );
  }

  if (error instanceof Error && error.message) return error.message;

  return fallback;
}

/** @deprecated Dùng getErrorMessage — giữ alias tạm cho diff nhỏ nếu còn sót */
export const getApiErrorMessage = getErrorMessage;

interface ApiErrorResponse {
  error?: { message?: string };
  message?: string;
}

interface ResponseError {
  response?: { data?: ApiErrorResponse };
}

function isResponseError(error: unknown): error is ResponseError {
  return typeof error === "object" && error !== null && "response" in error;
}
