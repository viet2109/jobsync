// src/features/jobs/types/job.types.ts

/** ===== Enums (dạng union string, khớp response BE JSON) ===== */
export type EmploymentType =
  | "FULL_TIME"
  | "PART_TIME"
  | "CONTRACT"
  | "INTERNSHIP"
  | "FREELANCE";

export type ExperienceLevel = "INTERN" | "JUNIOR" | "MID" | "SENIOR" | "LEAD";

export type WorkplaceType = "ONSITE" | "HYBRID" | "REMOTE";

export type SalaryPeriod = "MONTH" | "YEAR";

export type JobSortOption =
  | "relevance"
  | "matchScore"
  | "newest"
  | "salaryHigh";

export type ApplicationStatus =
  | "PENDING"
  | "REVIEWING"
  | "ACCEPTED"
  | "REJECTED";

/** ===== Nested shapes ===== */
export interface Company {
  id: string;
  name: string;
  logo: string;
  industry: string;
  size: string;
  verified: boolean;
  rating: number;
}

export interface JobLocation {
  city: string;
  country: string;
  remote: boolean;
  workplace: WorkplaceType;
}

export interface Salary {
  visible: boolean;
  currency: string;
  min: number;
  max: number;
  period: SalaryPeriod;
}

export interface MatchInfo {
  /** 0-100, điểm phù hợp giữa CV candidate và job */
  score: number;
  strengths: string[];
  missingSkills: string[];
}

export interface JobStatistics {
  views: number;
  applications: number;
}

/** ===== Core entity ===== */
export interface Job {
  id: string;
  slug: string;
  title: string;
  company: Company;
  location: JobLocation;
  employmentType: EmploymentType;
  experienceLevel: ExperienceLevel;
  experienceYears: number;
  salary: Salary;
  skills: string[];
  description: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  benefits: string[];
  match: MatchInfo;
  statistics: JobStatistics;
  /** ISO 8601 date string */
  postedAt: string;
  /** ISO 8601 date string */
  deadline: string;
  saved: boolean;
  applied: boolean;
  featured: boolean;
}

/** ===== Query / filter params cho GET /jobs ===== */
export interface JobFilterParams {
  q?: string;
  location?: string;
  workplace?: WorkplaceType[];
  employmentType?: EmploymentType[];
  experienceLevel?: ExperienceLevel[];
  skills?: string[];
  salaryMin?: number;
  sort?: JobSortOption;
  page?: number;
  size?: number;
}

/** ===== Pagination envelope ===== */
export interface PaginationMeta {
  page: number;
  size: number;
  total: number;
  totalPages: number;
}

export interface PaginatedJobs {
  items: Job[];
  meta: PaginationMeta;
}

/** ===== Apply flow ===== */
export interface ApplyJobPayload {
  jobId: string;
  coverLetter?: string;
}

export interface ApplyJobResult {
  applicationId: string;
  jobId: string;
  status: ApplicationStatus;
  appliedAt: string;
}

/** ===== Chuẩn hoá lỗi API (khớp response envelope trong API contract) ===== */
export interface ApiErrorShape {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}
