import { PageAmbient } from "@/components/ui";
import { Outlet } from "react-router-dom";
import { PublicFooter, PublicHeader } from "./components";

/**
 * Layout công khai — landing guest + browse việc làm (guest & auth).
 * Header/footer adaptive theo auth: không dẫn user đã login về `/` (OnlyGuest)
 * hay hiện CTA đăng nhập/đăng ký.
 */
export function PublicLayout() {
  return (
    <div className="relative isolate flex min-h-dvh flex-col bg-background text-text-secondary">
      <PageAmbient tone="brand" intensity="soft" />
      <PublicHeader />
      <main className="relative flex-1">
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  );
}
