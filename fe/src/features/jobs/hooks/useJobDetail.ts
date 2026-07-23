// src/features/jobs/hooks/useToggleSaveJob.ts
import { QUERY_KEYS } from "@/config/query-keys";
import { getErrorMessage } from "@/lib/api/error";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { Job, PaginatedJobs } from "../types/job.types";
import { jobsApi } from "../api/jobsApi";

export function useToggleSaveJob() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (jobId: string) => jobsApi.toggleSaveJob(jobId),

    onMutate: async (jobId: string) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.JOBS.ALL });

      const previousLists = queryClient.getQueriesData<PaginatedJobs>({
        queryKey: QUERY_KEYS.JOBS.LISTS,
      });
      const previousDetail = queryClient.getQueryData<Job>(
        QUERY_KEYS.JOBS.DETAIL(jobId),
      );

      const flipSaved = (job: Job): Job =>
        job.id === jobId ? { ...job, saved: !job.saved } : job;

      queryClient.setQueriesData<PaginatedJobs>(
        { queryKey: QUERY_KEYS.JOBS.LISTS },
        (old) => (old ? { ...old, items: old.items.map(flipSaved) } : old),
      );
      queryClient.setQueryData<Job>(QUERY_KEYS.JOBS.DETAIL(jobId), (old) =>
        old ? flipSaved(old) : old,
      );

      return { previousLists, previousDetail };
    },

    onError: (error, jobId, context) => {
      context?.previousLists?.forEach(([key, data]) =>
        queryClient.setQueryData(key, data),
      );
      if (context?.previousDetail) {
        queryClient.setQueryData(
          QUERY_KEYS.JOBS.DETAIL(jobId),
          context.previousDetail,
        );
      }
      toast.error(getErrorMessage(error));
    },

    onSuccess: (updatedJob: Job) => {
      toast.success(
        updatedJob.saved ? "Đã lưu tin tuyển dụng" : "Đã bỏ lưu tin tuyển dụng",
      );
    },
  });
}
