import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

type AuthStatusTone = "brand" | "accent" | "warning" | "error" | "success";

interface AuthStatusHeaderProps {
  icon: LucideIcon;
  iconClassName?: string;
  tone?: AuthStatusTone;
  title: string;
  description: ReactNode;
}

const toneClassMap: Record<AuthStatusTone, string> = {
  brand: "bg-primary-subtle text-primary",
  accent: "bg-accent-subtle text-accent",
  warning: "bg-warning/10 text-warning",
  error: "bg-error-subtle text-error",
  success: "bg-success/10 text-success",
};

/**
 * Header dùng chung cho các view trạng thái auth (verify-pending,
 * forgot-password sent, reset-password invalid/success...): icon tròn +
 * heading + mô tả, canh giữa. Tách riêng vì khối này lặp y hệt ở 6 nơi
 * khác nhau bên dưới, chỉ khác icon/tone/nội dung.
 */
export function AuthStatusHeader({
  icon: Icon,
  iconClassName,
  tone = "brand",
  title,
  description,
}: AuthStatusHeaderProps) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "mx-auto flex size-16 items-center justify-center rounded-2xl",
          toneClassMap[tone],
        )}
      >
        <Icon className={cn("size-8", iconClassName)} />
      </motion.div>

      <div className="mt-6 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
          {title}
        </h1>
        <p className="mt-3 text-sm leading-6 text-text-secondary sm:text-base">
          {description}
        </p>
      </div>
    </>
  );
}

