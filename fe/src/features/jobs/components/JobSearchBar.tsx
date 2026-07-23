// src/features/jobs/components/JobSearchBar.tsx
import { Button } from "@/components";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { motion } from "framer-motion";
import { MapPin, Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SORT_OPTIONS } from "../constants/job.constants";
import type { JobFilterParams, JobSortOption } from "../types/job.types";

interface JobSearchBarProps {
  filters: JobFilterParams;
  onUpdateFilters: (patch: Partial<JobFilterParams>) => void;
  activeFilterCount: number;
  onToggleFilterPanel: () => void;
}

export function JobSearchBar({
  filters,
  onUpdateFilters,
  activeFilterCount,
  onToggleFilterPanel,
}: JobSearchBarProps) {
  const [keyword, setKeyword] = useState(filters.q ?? "");
  const [location, setLocation] = useState(filters.location ?? "");
  const debouncedKeyword = useDebouncedValue(keyword, 400);
  const debouncedLocation = useDebouncedValue(location, 400);

  // Đồng bộ input → URL filters SAU khi debounce, không gọi API mỗi lần gõ phím
  useEffect(() => {
    if (debouncedKeyword !== (filters.q ?? ""))
      onUpdateFilters({ q: debouncedKeyword });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedKeyword]);

  useEffect(() => {
    if (debouncedLocation !== (filters.location ?? ""))
      onUpdateFilters({ location: debouncedLocation });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedLocation]);

  // Nếu filter bị reset từ nơi khác (vd nút "Xoá bộ lọc"), đồng bộ ngược lại vào input
  useEffect(() => {
    setKeyword(filters.q ?? "");
    setLocation(filters.location ?? "");
  }, [filters.q, filters.location]);

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-border-default bg-surface p-3 shadow-sm sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search
          size={18}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-text-disabled"
        />
        <input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Vị trí, công ty, kỹ năng..."
          className="h-11 w-full rounded-xl border border-transparent bg-surface-muted pl-10 pr-9 text-sm text-text-primary outline-none transition-colors placeholder:text-text-disabled focus:border-primary focus:bg-surface focus:ring-2 focus:ring-primary-subtle"
        />
        {keyword && (
          <button
            type="button"
            onClick={() => setKeyword("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-disabled hover:text-text-secondary"
            aria-label="Xoá từ khoá"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <div className="relative sm:w-52">
        <MapPin
          size={18}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-text-disabled"
        />
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Địa điểm"
          className="h-11 w-full rounded-xl border border-transparent bg-surface-muted pl-10 pr-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-disabled focus:border-primary focus:bg-surface focus:ring-2 focus:ring-primary-subtle"
        />
      </div>

      <select
        value={filters.sort}
        onChange={(e) =>
          onUpdateFilters({ sort: e.target.value as JobSortOption })
        }
        className="h-11 rounded-xl border border-border-default bg-surface px-3 text-sm text-text-secondary outline-none focus:border-primary focus:ring-2 focus:ring-primary-subtle sm:w-48"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      <Button
        variant="outline"
        className="relative h-11 shrink-0 sm:w-auto"
        onClick={onToggleFilterPanel}
      >
        <SlidersHorizontal size={16} className="mr-1.5" />
        Bộ lọc
        {activeFilterCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="ml-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-semibold text-on-primary"
          >
            {activeFilterCount}
          </motion.span>
        )}
      </Button>
    </div>
  );
}
