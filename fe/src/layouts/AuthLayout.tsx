import { PageAmbient } from "@/components/ui";
import { Outlet } from "react-router-dom";

/**
 * Shell auth — không có nav chrome.
 * Cung cấp nền ambient chung; Login/Register dùng AuthSplitLayout (feature),
 * các màn phụ dùng AuthCenteredLayout.
 */
export function AuthLayout() {
  return (
    <div className="relative isolate min-h-dvh overflow-hidden bg-background text-text-secondary">
      <PageAmbient tone="brand" intensity="strong" />
      <Outlet />
    </div>
  );
}
