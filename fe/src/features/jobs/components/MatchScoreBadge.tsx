// src/features/jobs/components/MatchScoreBadge.tsx
import { useCountUp } from "@/hooks/useCountUp";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface MatchScoreBadgeProps {
  score: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  animate?: boolean; // Cho phép tắt/bật chạy số tùy ngữ cảnh (ví dụ: tắt ở JobCard để mượt hơn)
  className?: string;
}

const SIZE_STYLES = {
  sm: {
    wrapper: "h-7 px-2.5 gap-1",
    text: "text-xs",
    icon: 12,
    numWidth: "w-[32px]",
  },
  md: {
    wrapper: "h-9 px-3 gap-1.5",
    text: "text-sm",
    icon: 14,
    numWidth: "w-[38px]",
  },
  lg: {
    wrapper: "h-11 px-4 gap-2",
    text: "text-base",
    icon: 16,
    numWidth: "w-[44px]",
  },
} as const;

// 🟢 Đưa định nghĩa màu sắc vào Component để Tailwind không quét sót class
// Dùng token --color-score-* (đã định nghĩa riêng cho ngữ nghĩa match score,
// tách biệt với --color-success/warning/error vốn dành cho trạng thái hệ thống)
const TIER_STYLES = {
  perfect: { bg: "bg-score-excellent text-white", label: "Rất phù hợp" },
  good: { bg: "bg-score-good text-slate-900", label: "Phù hợp" }, // nền lime sáng cố định, chữ tối để đủ contrast
  average: { bg: "bg-score-fair text-slate-900", label: "Khá ổn" }, // nền vàng sáng cả 2 mode, giữ chữ tối để đủ contrast
  low: { bg: "bg-surface-elevated text-text-secondary", label: "Ít phù hợp" },
} as const;

function getMatchStyles(score: number) {
  if (score >= 85) return TIER_STYLES.perfect;
  if (score >= 65) return TIER_STYLES.good;
  if (score >= 45) return TIER_STYLES.average;
  return TIER_STYLES.low;
}

export function MatchScoreBadge({
  score,
  size = "md",
  showLabel = false,
  animate = true, // Mặc định tắt chạy số ở danh sách để tối ưu hiệu năng
  className = "",
}: MatchScoreBadgeProps) {
  // Nếu bật animate thì lấy số chạy, không thì lấy số tĩnh gốc
  const animatedScore = useCountUp(animate ? score : 0);
  const displayScore = animate ? animatedScore : score;

  const styles = getMatchStyles(score);
  const sizing = SIZE_STYLES[size];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 350, damping: 20 }}
      className={`inline-flex items-center justify-center rounded-full font-semibold shadow-sm transition-colors ${styles.bg} ${sizing.wrapper} ${sizing.text} ${className}`}
      title={`Độ phù hợp: ${score}%`}
    >
      <Sparkles size={sizing.icon} className="shrink-0 opacity-90" />

      {/* Thêm khống chế chiều rộng và căn phải để số nhảy không làm giật chiều rộng của cả Badge */}
      <span
        className={`inline-block text-right tabular-nums ${sizing.numWidth}`}
      >
        {displayScore}%
      </span>

      {showLabel && (
        <span className="font-medium opacity-85 shrink-0">
          · {styles.label}
        </span>
      )}
    </motion.div>
  );
}
