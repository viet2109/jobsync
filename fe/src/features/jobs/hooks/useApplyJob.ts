// src/features/jobs/hooks/useApplyJob.ts
import { QUERY_KEYS } from "@/config/query-keys";
import { getErrorMessage } from "@/lib/api/error";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { jobsApi } from "../api/jobsApi";
import type { ApplyJobPayload, Job, PaginatedJobs } from "../types/job.types";

export function useApplyJob() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ApplyJobPayload) => jobsApi.applyToJob(payload),

    onMutate: async ({ jobId }: ApplyJobPayload) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.JOBS.ALL });

      const previousLists = queryClient.getQueriesData<PaginatedJobs>({
        queryKey: QUERY_KEYS.JOBS.LISTS,
      });
      const previousDetail = queryClient.getQueryData<Job>(
        QUERY_KEYS.JOBS.DETAIL(jobId),
      );

      const markApplied = (job: Job): Job =>
        job.id === jobId
          ? {
              ...job,
              applied: true,
              statistics: {
                ...job.statistics,
                applications: job.statistics.applications + 1,
              },
            }
          : job;

      queryClient.setQueriesData<PaginatedJobs>(
        { queryKey: QUERY_KEYS.JOBS.LISTS },
        (old) => (old ? { ...old, items: old.items.map(markApplied) } : old),
      );
      queryClient.setQueryData<Job>(QUERY_KEYS.JOBS.DETAIL(jobId), (old) =>
        old ? markApplied(old) : old,
      );

      return { previousLists, previousDetail, jobId };
    },

    onError: (error, _payload, context) => {
      context?.previousLists?.forEach(([key, data]) =>
        queryClient.setQueryData(key, data),
      );
      if (context?.previousDetail) {
        queryClient.setQueryData(
          QUERY_KEYS.JOBS.DETAIL(context.jobId),
          context.previousDetail,
        );
      }
      toast.error(getErrorMessage(error));
    },

    onSuccess: () => {
      toast.success(
        "Ứng tuyển thành công! Nhà tuyển dụng sẽ xem xét hồ sơ của bạn.",
      );
    },

    onSettled: (_data, _err, { jobId }) => {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.JOBS.DETAIL(jobId),
      });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.APPLICATIONS.MINE });
    },
  });
}
