// src/features/jobs/components/Pagination.tsx
import { Button } from "@/components";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;
  const pageNumbers = getPageNumbers(page, totalPages);

  return (
    <nav
      className="flex items-center justify-center gap-1.5"
      aria-label="Phân trang danh sách việc làm"
    >
      <Button
        variant="ghost"
        size="icon"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        aria-label="Trang trước"
        leftIcon={<ChevronLeft size={16} />}
      ></Button>

      {pageNumbers.map((item, i) =>
        item === "ellipsis" ? (
          <span key={`ellipsis-${i}`} className="px-1.5 text-text-disabled">
            …
          </span>
        ) : (
          <motion.button
            key={item}
            onClick={() => onPageChange(item)}
            whileTap={{ scale: 0.9 }}
            className={`relative flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-colors ${
              item === page
                ? "text-on-primary"
                : "text-text-secondary hover:bg-surface-hover"
            }`}
          >
            {item === page && (
              <motion.span
                layoutId="pagination-active-pill"
                className="absolute inset-0 rounded-lg bg-primary"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{item}</span>
          </motion.button>
        ),
      )}

      <Button
        variant="ghost"
        size="icon"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        aria-label="Trang sau"
        rightIcon={<ChevronRight size={16} />}
      ></Button>
    </nav>
  );
}

/** Rút gọn dãy số trang kiểu "1 … 4 5 6 … 20" */
function getPageNumbers(
  current: number,
  total: number,
): (number | "ellipsis")[] {
  const delta = 1;
  const range: (number | "ellipsis")[] = [1];
  const start = Math.max(2, current - delta);
  const end = Math.min(total - 1, current + delta);

  if (start > 2) range.push("ellipsis");
  for (let i = start; i <= end; i++) range.push(i);
  if (end < total - 1) range.push("ellipsis");
  if (total > 1) range.push(total);

  return range;
}
