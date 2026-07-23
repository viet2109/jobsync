import { cn } from "@/utils/cn";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface AuthCenteredLayoutProps {
  children: ReactNode;
  className?: string;
}

const easeOut = [0.16, 1, 0.3, 1] as const;

/**
 * Shell đơn giản, 1 cột, dùng cho các màn hình auth "phụ trợ" — không
 * phải điểm vào chính như Login/Register nên không cần panel brand lớn
 * (AuthSplitLayout). Phù hợp cho verify-email-pending, forgot-password,
 * reset-password: người dùng đang ở tác vụ hẹp, cần hoàn thành nhanh.
 */
export function AuthCenteredLayout({
  children,
  className,
}: AuthCenteredLayoutProps) {
  return (
    <section
      className={cn(
        "relative isolate mx-auto flex min-h-dvh w-full max-w-xl flex-1 items-center justify-center px-4 py-10",
        className,
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: easeOut }}
        className="relative w-full overflow-hidden rounded-3xl border border-border-default/80 bg-surface/80 p-8 shadow-2xl backdrop-blur-2xl sm:p-10"
      >
        <div className="relative">{children}</div>
      </motion.div>
    </section>
  );
}


