// src/features/jobs/components/JobFilters.tsx
import { Button } from "@/components";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import {
    EMPLOYMENT_TYPE_LABELS,
    EXPERIENCE_LEVEL_LABELS,
    POPULAR_SKILLS,
    WORKPLACE_LABELS,
} from "../constants/job.constants";
import type {
    EmploymentType,
    ExperienceLevel,
    JobFilterParams,
    WorkplaceType,
} from "../types/job.types";

interface JobFiltersProps {
  filters: JobFilterParams;
  onToggleArrayValue: (
    key: "workplace" | "employmentType" | "experienceLevel" | "skills",
    value: string,
  ) => void;
  onUpdateFilters: (patch: Partial<JobFilterParams>) => void;
  onReset: () => void;
  activeFilterCount: number;
  /** true = hiển thị như drawer overlay trên mobile; false = sidebar tĩnh trên desktop */
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

const SALARY_MIN_OPTIONS = [
  { label: "Không giới hạn", value: undefined },
  { label: "Từ 10 triệu", value: 10_000_000 },
  { label: "Từ 20 triệu", value: 20_000_000 },
  { label: "Từ 30 triệu", value: 30_000_000 },
  { label: "Từ 50 triệu", value: 50_000_000 },
];

export function JobFilters(props: JobFiltersProps) {
  return (
    <>
      {/* Desktop: sidebar tĩnh */}
      <div className="hidden lg:block">
        <FilterPanelContent {...props} />
      </div>

      {/* Mobile: drawer trượt từ phải, có overlay mờ phía sau */}
      <AnimatePresence>
        {props.isMobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={props.onCloseMobile}
              className="absolute inset-0 bg-overlay"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="absolute right-0 top-0 h-full w-full max-w-sm overflow-y-auto bg-surface p-5 shadow-xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-text-primary">
                  Bộ lọc
                </h3>
                <button onClick={props.onCloseMobile} aria-label="Đóng bộ lọc">
                  <X size={20} className="text-text-tertiary" />
                </button>
              </div>
              <FilterPanelContent {...props} />
              <Button className="mt-6 w-full" onClick={props.onCloseMobile}>
                Xem kết quả
              </Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

function FilterPanelContent({
  filters,
  onToggleArrayValue,
  onUpdateFilters,
  onReset,
  activeFilterCount,
}: JobFiltersProps) {
  return (
    <div className="space-y-6 rounded-2xl border border-border-default bg-surface p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-text-primary">Bộ lọc</h3>
        {activeFilterCount > 0 && (
          <button
            onClick={onReset}
            className="text-sm font-medium text-text-link hover:underline"
          >
            Xoá tất cả
          </button>
        )}
      </div>

      <FilterSection title="Hình thức làm việc">
        <ChipGroup
          options={
            Object.entries(WORKPLACE_LABELS) as [WorkplaceType, string][]
          }
          selected={filters.workplace ?? []}
          onToggle={(value) => onToggleArrayValue("workplace", value)}
        />
      </FilterSection>

      <FilterSection title="Loại hình công việc">
        <ChipGroup
          options={
            Object.entries(EMPLOYMENT_TYPE_LABELS) as [EmploymentType, string][]
          }
          selected={filters.employmentType ?? []}
          onToggle={(value) => onToggleArrayValue("employmentType", value)}
        />
      </FilterSection>

      <FilterSection title="Cấp bậc kinh nghiệm">
        <ChipGroup
          options={
            Object.entries(EXPERIENCE_LEVEL_LABELS) as [
              ExperienceLevel,
              string,
            ][]
          }
          selected={filters.experienceLevel ?? []}
          onToggle={(value) => onToggleArrayValue("experienceLevel", value)}
        />
      </FilterSection>

      <FilterSection title="Kỹ năng phổ biến">
        <ChipGroup
          options={POPULAR_SKILLS.map((s) => [s, s] as [string, string])}
          selected={filters.skills ?? []}
          onToggle={(value) => onToggleArrayValue("skills", value)}
        />
      </FilterSection>

      <FilterSection title="Mức lương tối thiểu">
        <div className="flex flex-col gap-1.5">
          {SALARY_MIN_OPTIONS.map((opt) => (
            <label
              key={opt.label}
              className="flex cursor-pointer items-center gap-2 text-sm text-text-secondary"
            >
              <input
                type="radio"
                name="salaryMin"
                checked={(filters.salaryMin ?? undefined) === opt.value}
                onChange={() => onUpdateFilters({ salaryMin: opt.value })}
                className="h-4 w-4 accent-primary"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </FilterSection>
    </div>
  );
}

function FilterSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h4 className="mb-2.5 text-sm font-medium text-text-secondary">
        {title}
      </h4>
      {children}
    </div>
  );
}

function ChipGroup({
  options,
  selected,
  onToggle,
}: {
  options: [string, string][];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map(([value, label]) => {
        const isActive = selected.includes(value);
        return (
          <button
            key={value}
            type="button"
            onClick={() => onToggle(value)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              isActive
                ? "border-primary bg-primary text-on-primary"
                : "border-border-default bg-surface text-text-secondary hover:border-primary-muted hover:text-primary"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
