// src/features/jobs/hooks/useJobs.ts
import { QUERY_KEYS } from "@/config/query-keys";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { JobFilterParams } from "../types/job.types";
import { jobsApi } from "../api/jobsApi";

export function useJobs(filters: JobFilterParams) {
  return useQuery({
    queryKey: QUERY_KEYS.JOBS.LIST(filters),
    queryFn: () => jobsApi.getJobs(filters),
    // Giữ data trang cũ khi chuyển trang/đổi filter → không bị "nháy" trắng, chỉ mờ nhẹ khi loading
    placeholderData: keepPreviousData,
    staleTime: 30_000,
  });
}
