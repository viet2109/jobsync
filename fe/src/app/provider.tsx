import { LoadingFallback } from "@/components/feedback/LoadingFallback";
import { Toaster } from "@/components/ui/toaster";
import { queryConfig } from "@/lib/queryClient";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Suspense, useState, type ReactNode } from "react";
import { ErrorBoundary } from "./ErrorBoundary";

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: queryConfig,
      }),
  );
  return (
    <Suspense
      fallback={
        <LoadingFallback
          message="Đang tải trang"
          description="JobSync đang nạp giao diện và đồng bộ dữ liệu cần thiết."
        />
      }
    >
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          {children}
          <Toaster />
        </QueryClientProvider>
      </ErrorBoundary>
    </Suspense>
  );
}
