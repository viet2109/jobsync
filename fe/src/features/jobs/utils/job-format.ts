import {
  differenceInCalendarDays,
  format,
  formatDistanceToNowStrict,
} from "date-fns";
import { vi } from "date-fns/locale";
import type { Salary } from "../types/job.types";

/** "18 - 28 triệu/tháng" hoặc "Thoả thuận" nếu salary.visible = false */
export function formatSalary(salary: Salary): string {
  if (!salary.visible) return "Thoả thuận";
  const periodLabel = salary.period === "MONTH" ? "tháng" : "năm";

  if (salary.currency === "VND") {
    const toTrieu = (n: number) => Math.round(n / 1_000_000);
    return `${toTrieu(salary.min)} - ${toTrieu(salary.max)} triệu/${periodLabel}`;
  }

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: salary.currency,
    maximumFractionDigits: 0,
  });
  return `${formatter.format(salary.min)} - ${formatter.format(salary.max)}/${periodLabel}`;
}

/** "3 ngày trước" */
export function formatPostedAt(postedAt: string): string {
  return formatDistanceToNowStrict(new Date(postedAt), {
    locale: vi,
    addSuffix: true,
  });
}

/** Nhãn hạn nộp + cờ "urgent" để tô đỏ khi deadline gần kề */
export function formatDeadline(deadline: string): {
  label: string;
  urgent: boolean;
  expired: boolean;
} {
  const days = differenceInCalendarDays(new Date(deadline), new Date());

  if (days < 0)
    return { label: "Đã hết hạn nộp", urgent: false, expired: true };
  if (days === 0)
    return { label: "Hạn nộp: hôm nay", urgent: true, expired: false };
  if (days <= 3)
    return { label: `Còn ${days} ngày để nộp`, urgent: true, expired: false };
  return {
    label: `Hạn nộp: ${format(new Date(deadline), "dd/MM/yyyy")}`,
    urgent: false,
    expired: false,
  };
}

/** Ánh xạ đúng "Match Score Color Scale" trong design system JobSync */
export type MatchTier = "excellent" | "good" | "fair" | "low";

interface MatchTierInfo {
  tier: MatchTier;
  label: string;
  barClass: string;
  textClass: string;
}

export function getMatchTier(score: number): MatchTierInfo {
  if (score >= 85) {
    return {
      tier: "excellent",
      label: "Rất phù hợp",
      barClass: "bg-match-500",
      textClass: "text-match-600",
    };
  }
  if (score >= 70) {
    return {
      tier: "good",
      label: "Phù hợp",
      barClass: "bg-[oklch(0.730_0.160_130)]",
      textClass: "text-[oklch(0.730_0.160_130)]",
    };
  }
  if (score >= 50) {
    return {
      tier: "fair",
      label: "Tạm ổn",
      barClass: "bg-warning",
      textClass: "text-warning",
    };
  }
  return {
    tier: "low",
    label: "Chưa phù hợp",
    barClass: "bg-error",
    textClass: "text-error",
  };
}
