import { ENV } from "@/config/env";
import type { ApiError } from "@/types";
import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";
import { getHttpAuth } from "./http-auth";

/**
 * Extend Axios config to track retry attempts
 */
interface RetryableRequest extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

// ═══════════════════════════════════════════════════════════════
// MAIN CLIENT
// ═══════════════════════════════════════════════════════════════
const axiosClient: AxiosInstance = axios.create({
  baseURL: ENV.VITE_API_BASE_URL,
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

// ═══════════════════════════════════════════════════════════════
// REQUEST INTERCEPTOR — Attach access token via auth bridge
// ═══════════════════════════════════════════════════════════════
axiosClient.interceptors.request.use(
  (config) => {
    const token = getHttpAuth().getAccessToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// ═══════════════════════════════════════════════════════════════
// REFRESH TOKEN LOGIC — Handle race conditions
// ═══════════════════════════════════════════════════════════════

/** Đang refresh? Để các request khác đợi */
let isRefreshing = false;

/** Queue các request đang đợi token mới */
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

/**
 * Xử lý queue sau khi refresh xong
 */
function processQueue(error: unknown, token: string | null = null) {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) reject(error);
    else if (token) resolve(token);
  });
  failedQueue = [];
}

/**
 * Gọi refresh endpoint
 * Refresh token tự gửi qua cookie (withCredentials: true)
 */
async function refreshAccessToken(): Promise<string> {
  /**
   * ⚠️ Dùng raw axios (không qua axiosClient) để tránh interceptor loop
   */
  const response = await axios.post<{ accessToken: string }>(
    `${ENV.VITE_API_BASE_URL}/auth/refresh`,
    {},
    { withCredentials: true },
  );

  const newAccessToken = response.data.accessToken;
  getHttpAuth().setAccessToken(newAccessToken);
  return newAccessToken;
}

// ═══════════════════════════════════════════════════════════════
// RESPONSE INTERCEPTOR — Handle 401 + refresh
// ═══════════════════════════════════════════════════════════════
axiosClient.interceptors.response.use(
  (response: AxiosResponse) => response.data?.data ?? response.data,

  async (error: AxiosError<{ error: ApiError }>) => {
    const originalRequest = error.config as RetryableRequest;

    // Không phải 401 hoặc đã retry → reject
    if (
      error.response?.status !== 401 ||
      originalRequest._retry ||
      originalRequest.url?.includes("/auth/refresh") ||
      originalRequest.url?.includes("/auth/login")
    ) {
      return Promise.reject(error);
    }

    // Đánh dấu đã retry để tránh loop
    originalRequest._retry = true;

    // Nếu đang refresh → đợi
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({
          resolve: (token) => {
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${token}`;
            }
            resolve(axiosClient(originalRequest));
          },
          reject,
        });
      });
    }

    // Bắt đầu refresh
    isRefreshing = true;

    try {
      const newToken = await refreshAccessToken();
      processQueue(null, newToken);

      // Retry request gốc với token mới
      if (originalRequest.headers) {
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
      }
      return axiosClient(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError, null);

      // Refresh failed → logout + redirect (handlers do feature auth cung cấp)
      getHttpAuth().onUnauthorized();

      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);

export const http = {
  get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return axiosClient.get<T>(url, config) as unknown as Promise<T>;
  },
  post<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    return axiosClient.post<T>(url, data, config) as unknown as Promise<T>;
  },
  put<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    return axiosClient.put<T>(url, data, config) as unknown as Promise<T>;
  },
  delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return axiosClient.delete<T>(url, config) as unknown as Promise<T>;
  },
};
