// src/features/jobs/hooks/useJob.ts
import { QUERY_KEYS } from "@/config/query-keys";
import { useQuery } from "@tanstack/react-query";
import { jobsApi } from "../api/jobsApi";

export function useJob(idOrSlug: string | undefined) {
  return useQuery({
    queryKey: QUERY_KEYS.JOBS.DETAIL(idOrSlug ?? ""),
    queryFn: () => jobsApi.getJobById(idOrSlug as string),
    enabled: Boolean(idOrSlug),
    staleTime: 60_000,
  });
}
