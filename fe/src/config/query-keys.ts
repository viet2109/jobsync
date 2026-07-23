// src/shared/constants/query-keys.ts
import type { JobFilterParams } from "@/features/jobs";

export const QUERY_KEYS = {
  AUTH: {
    CURRENT_USER: ["auth", "current-user"] as const,
  },
  JOBS: {
    ALL: ["jobs"] as const,
    LISTS: ["jobs", "list"] as const,
    LIST: (filters: JobFilterParams) => ["jobs", "list", filters] as const,
    DETAILS: ["jobs", "detail"] as const,
    DETAIL: (idOrSlug: string) => ["jobs", "detail", idOrSlug] as const,
    MATCH_SCORE: (id: string) => ["jobs", "match-score", id] as const,
  },
  APPLICATIONS: {
    BY_JOB: (jobId: string) => ["applications", "job", jobId] as const,
    MINE: ["applications", "mine"] as const,
  },
  RECRUITER: {
    STATS: ["recruiter", "stats"] as const,
    JOBS: ["recruiter", "jobs"] as const,
  },
  CANDIDATE_PROFILE: {
    ME: ["candidate-profile", "me"] as const,
  },
};
