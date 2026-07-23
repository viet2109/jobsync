import LoadingFallback from "@/components/feedback/LoadingFallback";
import { http } from "@/lib/api/axios";
import { configureHttpAuth } from "@/lib/api/http-auth";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useAuthStore } from "../store/authStore";
import type { RefreshTokenResponse } from "../types/auth.types";

interface AuthBootstrapperProps {
  children: ReactNode;
  fallback?: ReactNode;
}

/** Wire auth store ↔ HTTP layer (lib không import feature). */
function bindHttpAuth(): void {
  configureHttpAuth({
    getAccessToken: () => useAuthStore.getState().accessToken,
    setAccessToken: (token) => useAuthStore.getState().setAccessToken(token),
    onUnauthorized: () => {
      useAuthStore.getState().logout();
      window.location.href = "/login";
    },
  });
}

export function AuthBootstrapper({
  children,
  fallback,
}: AuthBootstrapperProps) {
  const [isInitializing, setIsInitializing] = useState(true);
  const hasInitialized = useRef(false);

  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    bindHttpAuth();

    const initAuth = async (): Promise<void> => {
      try {
        const data = await http.post<RefreshTokenResponse>("/auth/refresh");
        useAuthStore.getState().setAccessToken(data.accessToken);
      } catch {
        useAuthStore.getState().logout();
      } finally {
        setIsInitializing(false);
      }
    };

    void initAuth();
  }, []);

  if (isInitializing) {
    return (
      <>
        {fallback ?? (
          <LoadingFallback message="Đang khôi phục phiên đăng nhập..." />
        )}
      </>
    );
  }

  return <>{children}</>;
}
