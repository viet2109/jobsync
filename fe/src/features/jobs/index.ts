// ─── Public API — consumers import ONLY from `@/features/jobs` ───

// Components
export { ApplyModal } from "./components/ApplyModal";
export { EmptyState } from "./components/EmptyState";
export { JobCard } from "./components/JobCard";
export { JobDetailSkeleton } from "./components/JobDetailSkeleton";
export { JobFilters } from "./components/JobFilters";
export { JobListSkeleton } from "./components/JobListSkeleton";
export { JobSearchBar } from "./components/JobSearchBar";
export { MatchScoreBadge } from "./components/MatchScoreBadge";
export { Pagination } from "./components/Pagination";
export { SaveJobButton } from "./components/SaveJobButton";

// Constants
export {
  EMPLOYMENT_TYPE_LABELS,
  EXPERIENCE_LEVEL_LABELS,
  JOB_FILTER_DEFAULTS,
  SORT_OPTIONS,
  WORKPLACE_LABELS,
} from "./constants/job.constants";

// Hooks
export { useApplyJob } from "./hooks/useApplyJob";
export { useJob } from "./hooks/useJob";
export { useToggleSaveJob } from "./hooks/useJobDetail";
export { useJobFilters } from "./hooks/useJobFilters";
export { useJobs } from "./hooks/useJobs";

// Types
export type {
  ApplyJobPayload,
  Job,
  JobFilterParams,
  JobSortOption,
  PaginatedJobs,
  Salary,
} from "./types/job.types";

// Utils
export {
  formatDeadline,
  formatPostedAt,
  formatSalary,
  getMatchTier,
  type MatchTier,
} from "./utils/job-format";
