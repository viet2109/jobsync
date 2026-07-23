// src/features/jobs/constants/job.constants.ts
import type {
  EmploymentType,
  ExperienceLevel,
  JobSortOption,
  WorkplaceType,
} from '../types/job.types';

export const DEFAULT_PAGE_SIZE = 6;

export const EMPLOYMENT_TYPE_LABELS: Record<EmploymentType, string> = {
  FULL_TIME: 'Toàn thời gian',
  PART_TIME: 'Bán thời gian',
  CONTRACT: 'Hợp đồng',
  INTERNSHIP: 'Thực tập',
  FREELANCE: 'Freelance',
};

export const EXPERIENCE_LEVEL_LABELS: Record<ExperienceLevel, string> = {
  INTERN: 'Thực tập sinh',
  JUNIOR: 'Junior',
  MID: 'Middle',
  SENIOR: 'Senior',
  LEAD: 'Lead / Manager',
};

export const WORKPLACE_LABELS: Record<WorkplaceType, string> = {
  ONSITE: 'Tại văn phòng',
  HYBRID: 'Hybrid',
  REMOTE: 'Remote',
};

export const SORT_OPTIONS: { value: JobSortOption; label: string }[] = [
  { value: 'relevance', label: 'Liên quan nhất' },
  { value: 'matchScore', label: 'Độ phù hợp cao nhất' },
  { value: 'newest', label: 'Mới đăng gần đây' },
  { value: 'salaryHigh', label: 'Lương cao nhất' },
];

/** Dùng cho filter chip skill phổ biến (có thể thay bằng API /skills sau) */
export const POPULAR_SKILLS = [
  'React',
  'TypeScript',
  'Java',
  'Spring Boot',
  'Node.js',
  'Docker',
  'AWS',
  'PostgreSQL',
  'Figma',
  'Kubernetes',
];

export const JOB_FILTER_DEFAULTS = {
  page: 1,
  size: DEFAULT_PAGE_SIZE,
  sort: 'relevance' as JobSortOption,
};