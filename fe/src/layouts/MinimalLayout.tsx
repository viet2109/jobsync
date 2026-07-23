import { Outlet } from "react-router-dom";

/**
 * Layout tối giản cho 403/404 — StatusPage tự lo chrome & ambient.
 */
export function MinimalLayout() {
  return (
    <div className="min-h-dvh bg-background text-text-secondary">
      <Outlet />
    </div>
  );
}
