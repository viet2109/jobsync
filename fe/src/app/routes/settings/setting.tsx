import { SettingsNav } from '@/features/settings';
import { Outlet } from 'react-router-dom';


/**
 * Shell của toàn bộ khu vực Settings.
 * Đây là "content" nằm trong <Outlet /> của DashboardLayout (hoặc bất kỳ
 * layout nào khác bọc ngoài) — bản thân nó lại có local nav + <Outlet />
 * riêng cho 4 section con (account / security / notifications / danger-zone).
 */
export default function SettingsRoute() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-text-primary">
          Cài đặt tài khoản
        </h1>
        <p className="mt-1 text-sm text-text-tertiary">
          Quản lý thông tin cá nhân, bảo mật và tuỳ chọn thông báo của bạn.
        </p>
      </header>

      <div className="lg:grid lg:grid-cols-[240px_1fr] lg:items-start lg:gap-8">
        <SettingsNav />

        <div className="mt-4 min-w-0 lg:mt-0">
          <Outlet />
        </div>
      </div>
    </div>
  );
}