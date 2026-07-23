import { PageAmbient } from "@/components/ui";
import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { DashboardSidebar, DashboardTopbar } from "./components";

/**
 * Layout workspace đã đăng nhập — sidebar theo role + topbar + vùng nội dung.
 * Responsive: drawer trên mobile, sidebar cố định từ `lg`.
 */
export function DashboardLayout() {
  const { pathname } = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [navPath, setNavPath] = useState(pathname);

  // Đóng drawer mobile khi pathname đổi (không dùng effect — tránh cascade render)
  if (pathname !== navPath) {
    setNavPath(pathname);
    if (sidebarOpen) setSidebarOpen(false);
  }

  return (
    <div className="relative flex h-screen overflow-hidden bg-background text-text-secondary">
      <PageAmbient
        tone="brand"
        intensity="soft"
        withOrbs={false}
        className="hidden lg:block"
      />

      <DashboardSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="relative flex min-w-0 flex-1 flex-col">
        <DashboardTopbar onMenuClick={() => setSidebarOpen(true)} />

        <main className="relative flex-1 overflow-x-hidden overflow-y-auto">
          <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
